# 🎡 Bilişim Çarkıfelek — İnteraktif Sınıf İçi Öğrenme ve Bilgi Yarışması

**Bilişim Çarkıfelek**, Bilişim Teknolojileri, Bilgisayar İşletmenliği ve Temel Bilgisayar Okuryazarlığı derslerinde **akıllı tahta, projeksiyon, tablet ve mobil cihazlar** üzerinden sınıfça oynanabilmesi için geliştirilmiş, **%100 tarayıcı tabanlı** (harici sunucu veya veritabanı gerektirmeyen) interaktif bir **Çarkıfelek + 3D Bilgi Kartı (Flashcard)** uygulamasıdır. 🚀

---

## 📸 Proje Görselleri ve Arayüz Galerisi

BilişimÇarkı eğitsel mini oyunu, renk psikolojisi ve görsel hiyerarşi kurallarına uygun olarak masaüstü, tablet ve mobil cihazlar için özel olarak geliştirilmiştir:

<a href=""><img align="center" src="https://github.com/StarLordBerke/bilisim-carkifelek/blob/main/bilisim-carkifelek/img/bilisim-carkifelek-1.png" alt="anasayfa" width="1200"/></a>

<a href=""><img align="center" src="https://github.com/StarLordBerke/bilisim-carkifelek/blob/main/bilisim-carkifelek/img/bilisim-carkifelek-2.png" alt="anasayfa" width="1200"/></a>

---

## 🌐 Canlı Demo & Canlıya Alınmış Sürüm (Live Deployment)

Projenin canlı ortamda çalışan tam fonksiyonel sürümüne aşağıdaki bağlantılardan anında erişebilirsiniz:

- 🚀 **Canlı Uygulama (Canlıya Alınmış Hali):** [https://bilisim-carkifelek.vercel.app/](https://bilisim-carkifelek.vercel.app/)

---

## 🎯 Projenin Geliştirilme Amacı

Klasik soru-cevap yöntemleri yerine öğrencilerin derse aktif katılımını artırmak, konuları eğlenceli bir rekabet ortamında pekiştirmek ve öğretmenlere sınıf yönetimini kolaylaştıran pratik bir dijital araç sunmak amacıyla geliştirilmiştir:

- 🧑‍🏫 **Adil ve Heyecanlı Öğrenci Seçimi:** İnteraktif çark sayesinde her öğrenci eşit şansla seçilir; çıkan öğrenciyi listeden eleme özelliğiyle tüm sınıfa sıra gelir.
- 🧠 **Kalıcı Öğrenme (Soru + Sade Cevap):** Çoktan seçmeli test ezberi yerine, düşündürücü **klasik açık uçlu sorular** ve kart çevrildiğinde görünen **net, maddeli açıklamalar** ile kavramların mantığı kavranır.
- ⚡ **Sıfır Kurulum & Çevrimdışı Hazır Yapı:** Tüm sınıf listesi, skorlar, ayarlar ve öğretmenin eklediği özel kartlar tarayıcı belleğinde (`localStorage`) saklanır; okul ortamında internet kesilse bile sorunsuz çalışır.

---

## ✨ Öne Çıkan Özellikler

### 🎡 İnteraktif İsim Çarkı ve Sınıf Yönetimi
- 🎨 Canlı renk dilimlerine sahip, akıcı ve fizik tabanlı dönen **SVG İsim Çarkı**
- 🎉 Öğrenci seçildiğinde **konfeti efekti** ve kutlama penceresi ile doğrudan tur başlatma
- ✅ **"Çıkan Öğrenciyi Listeden Çıkar"** seçeneği ve tek tıkla **"Listeyi Sıfırla"** desteği
- 📄 **`.pdf` veya `.txt` Dosyasından Otomatik Liste Yükleme:** Öğretmen sınıf listesini `.txt` veya `.pdf` formatında yüklediğinde isimler otomatik ayrıştırılır ve çark anında güncellenir
- ✏️ Tek tek öğrenci ekleme/silme veya toplu (alt alta) yapıştırma desteği

### 🃏 3D Dönebilen Bilgi Kartları (160 Soru)
- 📚 **160 adet** özenle hazırlanmış, anlaşılır ve sonu soru işareti (`?`) ile biten klasik soru
- 🔄 **3D Flip Animasyonu:** Sorunun yer aldığı ön yüzden, sade ve açıklayıcı maddelerin bulunduğu arka yüze akıcı geçiş
- 🔢 **1–160 Hızlı Numara Seçici & İleri/Geri Gezinme:** Öğretmen dilediği soru numarasına tek tıkla geçebilir, görülen soruları takip edebilir
- ➕ **Özel Kart Ekleme:** Öğretmen derse özel kendi soru veya kavram kartlarını ekleyip yönetebilir

### ⏱️ Geri Sayım Sayacı ve Skor Sistemi
- ⏲️ Varsayılan **2 dakika (120 sn)** olmak üzere ayarlanabilir tur süresi (`30 sn`, `45 sn`, `60 sn`, `90 sn`, `120 sn`)
- ▶️ **Başlat / Duraklat / Sıfırla** kontrolleri ve dairesel ilerleme halkası
- 🏆 **Alt Alta Tam İsimli Skor Tablosu:** Öğrenci isimlerinin kesilmeden tam göründüğü, manuel `+10 / -10` puan düzeltme destekli liderlik sıralaması

### 🔊 Ses Efektleri ve Dinlendirici Arka Plan Müziği (Web Audio API)
- 🎵 Harici ses dosyasına ihtiyaç duymadan tamamen **Web Audio API** ile sentezlenen:
  - Çark dönerken tıkırtı sesi
  - Öğrenci seçildiğinde kutlama melodisi
  - Süre son 5 saniyeye girdiğinde uyarı tik-tak sesi ve süre bitiminde gong sesi
  - Ders atmosferini destekleyen yumuşak, dinlendirici arka plan müziği (üst menüden tek tıkla açılıp kapatılabilir)

### 📱 Modern ve Uyumlu Arayüz
- 🌗 **Açık Mod (Light)** ve **Koyu Mod (Dark)** tema desteği
- 🖥️ Akıllı tahta, dizüstü bilgisayar, tablet ve mobil ekranlarla tam uyumlu **Responsive** tasarım

---

## 📚 Soru Havuzu ve Ünite Dağılımı (Toplam 160 Soru)

| Sıra | Ünite / Konu Başlığı | Soru Aralığı | Soru Sayısı |
| :--- | :--- | :---: | :---: |
| **1** | 💡 Bilgisayara Giriş, Tarihçe ve Bellek Birimleri | `1 – 24` | 24 Soru |
| **2** | 💻 Bilgisayar Çeşitleri | `25 – 48` | 24 Soru |
| **3** | 🧩 İç Donanım Birimleri (Anakart, İşlemci, RAM, Disk, PSU vb.) | `49 – 72` | 24 Soru |
| **4** | 🖨️ Dış Donanım Birimleri (Giriş, Çıkış ve Bağlantı Portları) | `73 – 96` | 24 Soru |
| **5** | 🌐 Ağ, Yazılım, BIOS ve İşletim Sistemi Temelleri | `97 – 120` | 24 Soru |
| **6** | 🪟 Windows 10 İşletim Sistemi Kullanımı | `121 – 160` | 40 Soru |
| **Toplam** | **Tüm Üniteler** | **`1 – 160`** | **160 Soru** |

---

## 🛠️ Kullanılan Teknolojiler

- ⚛️ **React 19** & **TypeScript**
- ⚡ **Vite**
- 🎨 **Tailwind CSS v4**
- 🎯 **Lucide React** (ikon seti)
- 📄 **PDF.js (`pdfjs-dist`)** (tarayıcı içinde `.pdf` sınıf listesi okuma)
- 🔊 **Web Audio API** (sıfır harici varlıkla ses efektleri ve arka plan müziği)

---

## 🚀 Kurulum ve Çalıştırma

Projeyi bilgisayarınızda yerel olarak çalıştırmak için:

```bash
# 1. Repoyu klonlayın
git clone https://github.com/KULLANICI_ADINIZ/bilisim-carkifelek.git
cd bilisim-carkifelek

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev
```

Uygulama varsayılan olarak `http://localhost:3000` adresinde açılacaktır.

### 📦 Üretim Derlemesi (Build)

```bash
npm run build
```

Oluşturulan statik dosyalar `dist/` klasörüne çıkarılır ve herhangi bir statik barındırma servisinde (GitHub Pages, Vercel, Netlify vb.) doğrudan yayınlanabilir.

---

## 🧑‍🏫 Sınıf İçi Kullanım Akışı

1. ⚙️ Üst menüden **Sınıf Listesi ve Ayarlar** panelini açarak sınıf listenizi yapıştırın veya `.pdf` / `.txt` dosyanızı yükleyin; tur süresini ve üniteyi seçin.
2. 🎡 **ÇARKI ÇEVİR** butonuna basarak soruyu yanıtlayacak öğrenciyi belirleyin.
3. ⏱️ Kutlama penceresinden **Turu Başlat** diyerek geri sayımı başlatın ve öğrencinin soruyu sözlü olarak açıklamasını bekleyin.
4. 🔄 Öğretmen gerektiğinde kartın üzerine veya **Cevabı Gör** butonuna tıklayarak kartı çevirip arka yüzdeki maddeli açıklamayı sınıfla paylaşır.
5. ✅ Öğrenci doğru yanıtlarsa **Bildi (+10 Puan)**, bilemezse **Bilemedi / Pas** butonuna basılır ve skor tablosu anında güncellenir.

---

<p align="center">
  🎓 Bilişim derslerinde keyifli, aktif ve kalıcı öğrenmeler dileriz! ✨
</p>
