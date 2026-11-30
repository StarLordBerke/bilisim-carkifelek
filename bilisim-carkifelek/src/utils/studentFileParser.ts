import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const HEADER_LINE_REGEX =
  /^((sıra(\s*no)?|no|numara|öğrenci(\s*no|\s*listesi)?|adı?(\s*ve)?\s*soyadı?|ad\s*soyad|isim(\s*listesi)?|sınıf(\s*listesi)?|tc(\s*kimlik)?|cinsiyet|açıklama)[\s\/\-:]*)+$/i;

function cleanCandidateName(raw: string): string | null {
  let line = raw.replace(/\s+/g, ' ').trim();
  // Remove leading bullet characters
  line = line.replace(/^[•●○▪▫\-–—*]+\s*/, '').trim();
  // Remove up to two leading numeric columns (e.g., "1. " or "1 1045 ")
  line = line.replace(/^\d+[\.\)\-:\s]+/, '').trim();
  line = line.replace(/^\d+[\.\)\-:\s]+/, '').trim();

  if (!line || line.length < 2) return null;
  if (HEADER_LINE_REGEX.test(line)) return null;
  if (!/[a-zA-ZçğıöşüÇĞİÖŞÜ]{2,}/.test(line)) return null;

  return line;
}

function finalizeNames(rawLines: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const raw of rawLines) {
    // Support semicolon/comma separated lines as well as single-line entries
    const segments = raw.split(/\r?\n|;|,/);
    for (const seg of segments) {
      const cleaned = cleanCandidateName(seg);
      if (!cleaned) continue;
      const key = cleaned.toLocaleLowerCase('tr-TR');
      if (!seen.has(key)) {
        seen.add(key);
        result.push(cleaned);
      }
    }
  }

  return result;
}

async function parseTxtFile(file: File): Promise<string[]> {
  const buffer = await file.arrayBuffer();
  let text = '';
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(buffer);
  } catch {
    // Fallback for Turkish Windows-1254 ANSI text files
    text = new TextDecoder('windows-1254').decode(buffer);
  }
  return finalizeNames(text.split(/\r?\n/));
}

interface PdfTextAtom {
  x: number;
  y: number;
  str: string;
}

async function parsePdfFile(file: File): Promise<string[]> {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;

  const extractedLines: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    const atoms: PdfTextAtom[] = [];
    for (const item of content.items) {
      if ('str' in item && typeof item.str === 'string') {
        const str = item.str.trim();
        if (!str) continue;
        const transform = item.transform as number[];
        atoms.push({
          x: transform?.[4] ?? 0,
          y: transform?.[5] ?? 0,
          str,
        });
      }
    }

    // Group atoms into visual rows by Y coordinate (top-to-bottom)
    atoms.sort((a, b) => b.y - a.y || a.x - b.x);
    const rows: { y: number; items: PdfTextAtom[] }[] = [];

    for (const atom of atoms) {
      const existingRow = rows.find((r) => Math.abs(r.y - atom.y) <= 4);
      if (existingRow) {
        existingRow.items.push(atom);
      } else {
        rows.push({ y: atom.y, items: [atom] });
      }
    }

    for (const row of rows) {
      row.items.sort((a, b) => a.x - b.x);
      const lineText = row.items.map((it) => it.str).join(' ');
      if (lineText.trim()) {
        extractedLines.push(lineText);
      }
    }
  }

  return finalizeNames(extractedLines);
}

export async function parseStudentsFromFile(file: File): Promise<string[]> {
  const nameLower = file.name.toLowerCase();
  const isPdf = nameLower.endsWith('.pdf') || file.type === 'application/pdf';
  const isTxt =
    nameLower.endsWith('.txt') ||
    file.type === 'text/plain' ||
    nameLower.endsWith('.csv');

  if (isPdf) {
    return parsePdfFile(file);
  }
  if (isTxt) {
    return parseTxtFile(file);
  }

  throw new Error('UNSUPPORTED_FORMAT');
}
