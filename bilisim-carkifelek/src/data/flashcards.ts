export type CategoryId =
  | 'all'
  | 'giris_tarihce_bellek'
  | 'bilgisayar_cesitleri'
  | 'ic_donanim'
  | 'dis_donanim'
  | 'ag_yazilim_bios'
  | 'windows_10';

export type CardTypeFilter = 'all' | 'concept' | 'question';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'all',
    label: 'Tümü (Karışık)',
    shortLabel: 'Tümü',
  },
  {
    id: 'giris_tarihce_bellek',
    label: '1. Bilgisayara Giriş & Tarihçe & Bellek Birimleri',
    shortLabel: 'Giriş & Bellek',
  },
  {
    id: 'bilgisayar_cesitleri',
    label: '2. Bilgisayar Çeşitleri',
    shortLabel: 'Bilgisayar Çeşitleri',
  },
  {
    id: 'ic_donanim',
    label: '3. İç Donanım Birimleri',
    shortLabel: 'İç Donanım',
  },
  {
    id: 'dis_donanim',
    label: '4. Dış Donanım Birimleri',
    shortLabel: 'Dış Donanım',
  },
  {
    id: 'ag_yazilim_bios',
    label: '5. Ağ, Yazılım, BIOS ve İşletim Sistemi',
    shortLabel: 'Ağ, Yazılım & BIOS',
  },
  {
    id: 'windows_10',
    label: '6. Windows 10 İşletim Sistemi Kullanımı',
    shortLabel: 'Windows 10',
  },
];

export interface Flashcard {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  cardType?: 'concept' | 'question';
  term: string;
  hint: string;
  explanation: string[];
  isCustom?: boolean;
}

export const DEFAULT_STUDENTS: string[] = [
  'Arif Mert SUBAŞI',
  'Bengisu ÖZDUR',
  'Deniz TEMEL',
  'Ece Nur IŞIK',
  'Elif İrem SARAR',
  'Elifsu KÜNÇ',
  'Hilal SONKÜR',
  'Kardelen BUDAK',
  'Kübra HOTOĞLU',
  'Kübra METİN',
  'Merve Tuğba CÖMERT',
  'Muhammet DEMİREL',
  'Rabia DÜZGÜN',
  'Rüveyda ŞENTÜRK',
  'Selin DİREKÇİ',
  'Sevde YÜKSEL',
  'Sümeyye DEMİR',
  'Yasin YILDIZ',
];

export const DEFAULT_FLASHCARDS: Flashcard[] = [
  // =========================================================
  // 1. BİLGİSAYARA GİRİŞ & TARİHÇE & BELLEK BİRİMLERİ (1 - 24)
  // =========================================================
  {
    id: 'card-1',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Veri, Enformasyon ve Bilgi arasındaki farkı bir örnekle açıklayınız?',
    hint: '',
    explanation: [
      'Veri, işlenmemiş ham gerçeklerdir (Örn: Termometrenin gösterdiği "38°C" değeri).',
      'Enformasyon, verinin anlamlandırılmış halidir (Örn: "Hava bugün çok sıcak").',
      'Bilgi ise bu anlamdan çıkarılan ve eyleme dönüşen sonuçtur (Örn: "Dışarı çıkarken şapka takılmalı").',
    ],
  },
  {
    id: 'card-2',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Bilgisayar nedir ve temel olarak hangi işlevleri yerine getirir?',
    hint: '',
    explanation: [
      'Bilgisayar; kullanıcıdan aldığı verileri aritmetik ve mantıksal işlemlerden geçirerek işleyen elektronik bir cihazdır.',
      'İşlediği verileri saklayabilir, başka cihazlarla paylaşabilir ve sonuçları anlaşılır bilgi olarak kullanıcıya sunar.',
    ],
  },
  {
    id: 'card-3',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Bilgisayarın 4 temel çalışma aşaması sırasıyla nelerdir?',
    hint: '',
    explanation: [
      '1. Girdi (Input): Klavye, fare veya mikrofon gibi cihazlarla veri alınır.',
      '2. İşleme (Processing): Alınan veriler işlemci (CPU) tarafından hesaplanıp işlenir.',
      '3. Depolama (Storage): Veriler geçici olarak RAM’de, kalıcı olarak SSD/HDD’de saklanır.',
      '4. Çıktı (Output): Elde edilen sonuç monitör, yazıcı veya hoparlör ile kullanıcıya sunulur.',
    ],
  },
  {
    id: 'card-4',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Dünyanın ilk genel amaçlı elektronik bilgisayarı olan ENIAC hakkında neler biliyorsunuz?',
    hint: '',
    explanation: [
      '1943-1946 yılları arasında ABD’de askerî balistik hesaplamaları hızlı yapmak amacıyla geliştirilmiştir.',
      'Vakum tüpleriyle çalışır, yaklaşık 30 ton ağırlığındadır ve bir oda büyüklüğünde yer kaplardı.',
    ],
  },
  {
    id: 'card-5',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Türkiye’de kullanılan ilk bilgisayarın adı nedir ve hangi kurumda kullanılmıştır?',
    hint: '',
    explanation: [
      'Türkiye’de kullanılan ilk bilgisayar IBM 650’dir.',
      '1960 yılında Karayolları Genel Müdürlüğünde (KGM) yol yapımı ve mühendislik hesaplamaları için kullanılmıştır.',
    ],
  },
  {
    id: 'card-6',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Bilgisayarda kullanılan en küçük veri birimi nedir ve 1 Byte kaç Bit’ten oluşur?',
    hint: '',
    explanation: [
      'En küçük veri birimi Bit’tir; yalnızca 0 veya 1 değerini alabilir.',
      '8 tane Bit bir araya gelerek 1 Byte’ı oluşturur (Genellikle tek bir harfi veya karakteri temsil eder).',
    ],
  },
  {
    id: 'card-7',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Bilgisayarların gelişim sürecinde 1., 2. ve 3. nesilde kullanılan temel elektronik parçalar nelerdir?',
    hint: '',
    explanation: [
      '1. Nesil: Çok yer kaplayan ve çok ısınan Vakum Tüpleri kullanılmıştır.',
      '2. Nesil: Vakum tüplerinin yerini daha küçük ve hızlı olan Transistörler almıştır.',
      '3. Nesil: Binlerce devreyi tek bir yongada toplayan Entegre Devre (Çip) teknolojisine geçilmiştir.',
    ],
  },
  {
    id: 'card-8',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Abaküs, Blaise Pascal ve Charles Babbage bilgisayar tarihinde neden önemlidir?',
    hint: '',
    explanation: [
      'Abaküs (M.Ö. 3000): İnsanlık tarihinin bilinen en eski hesaplama aracıdır.',
      'Blaise Pascal (1642): Dişli çarklarla çalışan ilk mekanik hesap makinesini yapmıştır.',
      'Charles Babbage (1837): Modern bilgisayarların çalışma mantığına öncülük eden Analitik Makineyi tasarlamıştır.',
    ],
  },
  {
    id: 'card-9',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Bilgisayarlar tüm bilgileri neden yalnızca 0 ve 1 rakamlarıyla (ikili sayı sistemi) işler?',
    hint: '',
    explanation: [
      'Bilgisayarlar elektrikle çalışan elektronik devrelerden oluştuğu için iki durumu ayırt eder.',
      '1 "elektrik akımı var", 0 ise "elektrik akımı yok" anlamına gelir; tüm yazı, ses ve görüntüler bu kodlarla işlenir.',
    ],
  },
  {
    id: 'card-10',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Bilgisayarda Donanım (Hardware) ve Yazılım (Software) kavramları arasındaki fark nedir?',
    hint: '',
    explanation: [
      'Donanım; kasa, ekran, klavye, işlemci gibi gözle görülen ve elle tutulabilen fiziksel parçalardır.',
      'Yazılım ise bu donanım parçalarının ne zaman, nasıl çalışacağını yöneten programlar ve komutlardır.',
    ],
  },
  {
    id: 'card-11',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Bilgisayarların oda büyüklüğünden masa üstüne sığacak boyutlara küçülmesini sağlayan 4. nesil buluş nedir?',
    hint: '',
    explanation: [
      'Mikroişlemci (Microprocessor) teknolojisinin icat edilmesidir.',
      'Mikroişlemciler sayesinde kişisel bilgisayarlar (Altair 8800, IBM PC) üretilip evlere ve ofislere girmiştir.',
    ],
  },
  {
    id: 'card-12',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Bilişim Teknolojileri kavramı neyi ifade eder ve günlük hayatta nerelerde kullanılır?',
    hint: '',
    explanation: [
      'Bilginin bilgisayarlar ve iletişim ağları aracılığıyla toplanması, işlenmesi, saklanması ve paylaşılmasını sağlayan tüm teknolojilerdir.',
      'Eğitim, sağlık, bankacılık, ulaşım, e-devlet ve ticaret gibi pek çok alanda işleri hızlandırır.',
    ],
  },
  {
    id: 'card-13',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: '1 TB = 1024 GB olarak kabul edildiğinde, 3 TB kapasiteli bir disk kaç GB eder?',
    hint: '',
    explanation: [
      '3 TB = 3.072 GB eder.',
      'Büyük birimden küçük birime geçerken her basamakta 1024 ile çarpma yapılır: 3 × 1024 = 3.072 GB.',
    ],
  },
  {
    id: 'card-14',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'ENIAC bilgisayarı neden bu kadar büyük ve ağırdı?',
    hint: '',
    explanation: [
      'Çünkü içinde yaklaşık 18.000 adet büyük cam vakum tüpü ve kilometrelerce kablo bulunuyordu.',
      'Bu tüpler çok ısındığı için büyük soğutma sistemlerine ve geniş bir odaya ihtiyaç duyuluyordu.',
    ],
  },
  {
    id: 'card-15',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Klavyeden yazı yazıp ekranda gördüğümüzde klavye ve monitör hangi çalışma aşamalarını temsil eder?',
    hint: '',
    explanation: [
      'Klavye bilgisayara veri aktardığı için Girdi (Input) aşamasını temsil eder.',
      'Monitör ise işlenen sonucu bize gösterdiği için Çıktı (Output) aşamasını temsil eder.',
    ],
  },
  {
    id: 'card-16',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Bellek ölçü birimlerini en küçükten en büyüğe doğru sırasıyla sayar mısınız?',
    hint: '',
    explanation: [
      'Küçükten büyüğe sıralama: Bit < Byte < Kilobyte (KB) < Megabyte (MB) < Gigabyte (GB) < Terabyte (TB) < Petabyte (PB).',
      'Byte’tan sonraki her basamak bir öncekinden 1024 kat daha büyüktür.',
    ],
  },
  {
    id: 'card-17',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: '2 Byte büyüklüğünde bir veri toplam kaç Bit’ten oluşur?',
    hint: '',
    explanation: [
      '2 Byte = 16 Bit eder.',
      'Çünkü 1 Byte = 8 Bit’tir; 2 ile 8 çarpıldığında 16 Bit bulunur.',
    ],
  },
  {
    id: 'card-18',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: '2048 Megabyte (MB) büyüklüğündeki bir dosya kaç Gigabyte (GB) yer kaplar?',
    hint: '',
    explanation: [
      '2048 MB = 2 GB yer kaplar.',
      'Küçük birimden büyük birime geçerken 1024’e bölünür: 2048 ÷ 1024 = 2 GB.',
    ],
  },
  {
    id: 'card-19',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Karayolları Genel Müdürlüğünde kullanılan IBM 650 bilgisayarı yaklaşık kaç yıl hizmet vermiştir?',
    hint: '',
    explanation: [
      '1960 yılında kurulan IBM 650 yaklaşık 12 yıl boyunca mühendislik ve yol yapımı hesaplamalarında hizmet vermiştir.',
    ],
  },
  {
    id: 'card-20',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Transistörlerin icat edilmesi bilgisayarlarda ne gibi olumlu değişiklikler sağlamıştır?',
    hint: '',
    explanation: [
      'Vakum tüplerine göre çok daha küçük oldukları için bilgisayarların boyutları küçülmüştür.',
      'Daha az elektrik tüketip daha az ısınmış, işlem hızları ise katlanarak artmıştır.',
    ],
  },
  {
    id: 'card-21',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: '"Sınavdan 45 puan aldım" ve "Çok çalışıp notumu yükseltmeliyim" ifadeleri Veri ve Bilgi kavramlarından hangilerine örnektir?',
    hint: '',
    explanation: [
      '"45" tek başına ham bir değer olduğu için Veri’dir.',
      '"Çok çalışıp notumu yükseltmeliyim" ifadesi ise çıkarım sonucu eyleme dönük bir karar olduğu için Bilgi’dir.',
    ],
  },
  {
    id: 'card-22',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: '4 MB büyüklüğündeki bir müzik dosyası kaç Kilobyte (KB) eder?',
    hint: '',
    explanation: [
      '4 MB = 4.096 KB eder.',
      '1 MB = 1024 KB olduğu için 4 × 1024 = 4.096 KB olarak hesaplanır.',
    ],
  },
  {
    id: 'card-23',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Bir bilgisayarın sadece donanım parçalarının bulunması çalışması için yeterli midir? Neden?',
    hint: '',
    explanation: [
      'Yeterli değildir; donanımı yönetecek bir yazılıma (özellikle işletim sistemine) mutlaka ihtiyaç vardır.',
      'Yazılım olmadan ekran, işlemci ve diğer parçalar birbirleriyle uyumlu çalışamaz.',
    ],
  },
  {
    id: 'card-24',
    category: 'giris_tarihce_bellek',
    cardType: 'question',
    term: 'Her karakterin 1 Byte yer kapladığı bir metinde "BİLGİ" kelimesi toplam kaç Bit yer kaplar?',
    hint: '',
    explanation: [
      '"BİLGİ" kelimesi 5 harften oluştuğu için 5 Byte, yani 40 Bit yer kaplar.',
      'Hesaplama: 5 harf × 8 Bit = 40 Bit.',
    ],
  },

  // =========================================================
  // 2. BİLGİSAYAR ÇEŞİTLERİ (25 - 48)
  // =========================================================
  {
    id: 'card-25',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Sunucu Bilgisayar (Server) nedir ve hangi amaçla kullanılır?',
    hint: '',
    explanation: [
      'Ağ veya internet üzerindeki diğer bilgisayarlara 7/24 kesintisiz dosya, web sitesi ve veri hizmeti sağlayan çok güçlü bilgisayarlardır.',
      'Yüksek işlemci, RAM ve disk kapasitesine sahiptir; genellikle özel soğutmalı veri merkezlerinde tutulur.',
    ],
  },
  {
    id: 'card-26',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'İstemci Bilgisayar (Client) ne demektir?',
    hint: '',
    explanation: [
      'Ağ üzerinden bir sunucuya bağlanarak dosya, internet sayfası veya hizmet talep eden kullanıcı bilgisayarıdır.',
      'Okullarda, ofislerde veya evlerde kullandığımız masaüstü, dizüstü ve tabletler birer istemcidir.',
    ],
  },
  {
    id: 'card-27',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Tümleşik (All-in-One) bilgisayar nedir ve sağladığı başlıca avantajlar nelerdir?',
    hint: '',
    explanation: [
      'Kasa ve tüm iç donanım bileşenlerinin doğrudan monitörün arka gövdesi içinde toplandığı masaüstü bilgisayardır.',
      'Harici kasası olmadığı için kablo karmaşasını azaltır ve masa üstünde ciddi yer tasarrufu sağlar.',
    ],
  },
  {
    id: 'card-28',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Gömülü Bilgisayar (Embedded System) nedir? Günlük hayattan iki örnek veriniz?',
    hint: '',
    explanation: [
      'Büyük bir makine veya cihazın içine yerleştirilmiş, yalnızca tek bir özel görevi yerine getiren küçük bilgisayar sistemidir.',
      'Örnekler: Otomobillerdeki ABS fren ünitesi, çamaşır makinesi kontrol kartı, akıllı klima veya Arduino.',
    ],
  },
  {
    id: 'card-29',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Masaüstü Bilgisayar (Desktop) nedir ve neden parça yükseltmeye en uygun türdür?',
    hint: '',
    explanation: [
      'Kasa, ekran, klavye ve farenin birbirinden ayrı olduğu, sabit bir masada kullanılan güçlü bilgisayardır.',
      'Geniş kasası ve standart yuvaları sayesinde bozulan veya eskiyen parçalar (RAM, disk, ekran kartı) kolayca değiştirilebilir.',
    ],
  },
  {
    id: 'card-30',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Dizüstü Bilgisayar (Laptop / Notebook) kullanıcıya nasıl bir kolaylık sunar?',
    hint: '',
    explanation: [
      'Ekran, klavye, dokunmatik fare (touchpad) ve tüm donanımı tek bir katlanabilir gövdede toplar.',
      'Dahili bataryası sayesinde elektrik prizine bağlı kalmadan her yerde taşınabilir ve kullanılabilir.',
    ],
  },
  {
    id: 'card-31',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Tablet bilgisayarların dizüstü bilgisayarlardan temel farkı nedir?',
    hint: '',
    explanation: [
      'Tabletlerde sabit fiziksel bir klavye yerine tüm kontrolü sağlayan dokunmatik ekran bulunur.',
      'Daha ince, daha hafif ve genellikle mobil işletim sistemleriyle (Android, iPadOS) çalışan pratik cihazlardır.',
    ],
  },
  {
    id: 'card-32',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Akıllı saat ve akıllı bileklikler hangi teknoloji sınıfına girer ve neler ölçebilir?',
    hint: '',
    explanation: [
      'Vücuda takılan küçük bilgisayarlar olan Giyilebilir Teknoloji sınıfına girerler.',
      'Adım sayısı, kalp atış hızı, uyku düzeni ve kandaki oksijen gibi verileri sensörlerle takip ederler.',
    ],
  },
  {
    id: 'card-33',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Süper Bilgisayar (Supercomputer) nedir ve nerelerde kullanılır?',
    hint: '',
    explanation: [
      'Saniyede katrilyonlarca işlem yapabilen dünyanın en hızlı ve en yüksek kapasiteli dev bilgisayar sistemleridir.',
      'İklim ve hava durumu tahminleri, uzay araştırmaları ve karmaşık bilimsel simülasyonlarda kullanılır.',
    ],
  },
  {
    id: 'card-34',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'İş İstasyonu (Workstation) bilgisayarların normal masaüstü bilgisayarlardan farkı nedir?',
    hint: '',
    explanation: [
      'Çok ağır mühendislik çizimleri, 3D animasyon ve film kurgusu gibi profesyonel işler için üretilmiş yüksek güçlü bilgisayarlardır.',
      'Standart bilgisayarlara göre çok daha dayanıklı işlemci, hata düzeltmeli bellek (ECC) ve profesyonel ekran kartı içerir.',
    ],
  },
  {
    id: 'card-35',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Akıllı telefonlar neden birer mobil bilgisayar olarak kabul edilir?',
    hint: '',
    explanation: [
      'Çünkü içlerinde işlemci, RAM, depolama alanı, ekran ve işletim sistemi (Android/iOS) barındırırlar.',
      'Sesli görüşme yanında internete bağlanır, belge düzenler ve binlerce uygulamayı çalıştırabilirler.',
    ],
  },
  {
    id: 'card-36',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'UPS (Kesintisiz Güç Kaynağı) ne işe yarar ve hangi bilgisayarlar için çok önemlidir?',
    hint: '',
    explanation: [
      'Elektrik aniden kesildiğinde veya voltaj dalgalandığında bilgisayara geçici batarya enerjisi sağlayan güvenlik cihazıdır.',
      'Özellikle 7/24 çalışan sunucu bilgisayarlarda (Server) ve masaüstü sistemlerde veri kaybını önlemek için kritik öneme sahiptir.',
    ],
  },
  {
    id: 'card-37',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Bir otomobilin ABS fren sistemi ve hava yastığı kontrol ünitesinde çalışan bilgisayar hangi gruba girer?',
    hint: '',
    explanation: [
      'Gömülü Bilgisayar (Embedded System) grubuna girer.',
      'Çünkü bu sistemler yalnızca aracın güvenliğiyle ilgili tanımlanan tek görevi yerine getirmek üzere tasarlanmıştır.',
    ],
  },
  {
    id: 'card-38',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Mobil bilgisayarlara 3 örnek veriniz ve sunucu bilgisayarların neden mobil sayılmadığını açıklayınız?',
    hint: '',
    explanation: [
      'Mobil bilgisayar örnekleri: Dizüstü bilgisayar (Laptop), Tablet, Akıllı Telefon ve Akıllı Saat.',
      'Sunucular ise veri merkezlerinde sabit olarak duran, taşınması amaçlanmayan devasa merkezi sistemlerdir.',
    ],
  },
  {
    id: 'card-39',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Merkezi bir sunucudan dosya, yazıcı ve veri hizmeti alan kullanıcı bilgisayarlarına ne ad verilir?',
    hint: '',
    explanation: [
      'İstemci (Client) bilgisayar adı verilir.',
      'Sunucu hizmeti sağlayan taraf, istemci ise o hizmetten yararlanan kullanıcı bilgisayarıdır.',
    ],
  },
  {
    id: 'card-40',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Tümleşik (All-in-One) bilgisayarların geleneksel masaüstü bilgisayarlardan temel farkı nedir?',
    hint: '',
    explanation: [
      'Harici bir kasa kutusu bulunmaz; anakart, işlemci ve disk gibi tüm parçalar monitörün içine yerleştirilmiştir.',
      'Bu sayede çok daha az kablo kullanılır ve masa üstünde yer açılır.',
    ],
  },
  {
    id: 'card-41',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Masaüstü bilgisayarların dizüstü bilgisayarlara göre başlıca iki avantajı nedir?',
    hint: '',
    explanation: [
      '1. Parçaları (RAM, ekran kartı, depolama) kolayca yükseltilebilir ve tamir edilebilir.',
      '2. Geniş kasa içi hava akışı sayesinde ısınma sorunu daha azdır ve soğutması daha başarılıdır.',
    ],
  },
  {
    id: 'card-42',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Dizüstü bilgisayarların altındaki hava kanallarının yatak veya yastıkla kapatılması neye yol açar?',
    hint: '',
    explanation: [
      'Sıcak havanın dışarı çıkmasını engellediği için bilgisayar aşırı ısınır.',
      'Bu durum fan sesinin artmasına, bilgisayarın yavaşlamasına ve donanımı korumak için aniden kapanmasına yol açar.',
    ],
  },
  {
    id: 'card-43',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Okul, banka veya hastane gibi kurumlarda yüzlerce kullanıcının aynı anda bağlandığı ana bilgisayar türü hangisidir?',
    hint: '',
    explanation: [
      'Sunucu Bilgisayar (Server) türüdür.',
      'Tüm kullanıcıların dosyalarını ve veritabanlarını güvenli bir merkezde tutup paylaşır.',
    ],
  },
  {
    id: 'card-44',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'İklim modellemesi ve uzay araştırmaları gibi devasa hesaplamalar hangi bilgisayar türünde yapılır?',
    hint: '',
    explanation: [
      'Süper Bilgisayarlarda (Supercomputer) yapılır.',
      'Binlerce işlemcinin aynı anda paralel çalışmasıyla normal bilgisayarların yıllarca sürecek işlerini dakikalar içinde çözerler.',
    ],
  },
  {
    id: 'card-45',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Büyük kasa masada yer kaplasın istemeyen ama geniş ekranlı sabit bir bilgisayar arayan kişi hangi türü seçmelidir?',
    hint: '',
    explanation: [
      'Tümleşik (All-in-One) bilgisayar seçmelidir.',
      'Sadece tek bir güç kablosuyla çalışabildiği için ofis ve resepsiyon masalarında çok tercih edilir.',
    ],
  },
  {
    id: 'card-46',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Çamaşır makinesi, akıllı klima ve trafik lambası kontrolcüsü hangi bilgisayar sınıfına örnektir?',
    hint: '',
    explanation: [
      'Gömülü Bilgisayar (Embedded System) sınıfına örnektir.',
      'Kullanıcı tarafından yeni programlar yüklenmez; sadece cihazın içindeki sabit görevi yürütürler.',
    ],
  },
  {
    id: 'card-47',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Elektrik kesintisi sırasında bilgisayarların zarar görmeden açık kalmasını sağlayan cihaza ne ad verilir?',
    hint: '',
    explanation: [
      'Kesintisiz Güç Kaynağı (UPS) adı verilir.',
      'Kullanıcıya çalışmalarını kaydedip bilgisayarı güvenli şekilde kapatması için zaman kazandırır.',
    ],
  },
  {
    id: 'card-48',
    category: 'bilgisayar_cesitleri',
    cardType: 'question',
    term: 'Mimari 3D çizim ve ağır film kurgusu yapan bir mühendis standart PC yerine hangi güçlü masaüstü türünü tercih eder?',
    hint: '',
    explanation: [
      'İş İstasyonu (Workstation) tercih eder.',
      'Çünkü yüksek performanslı çoklu işlem ve kesintisiz çizim render gücü gerektirir.',
    ],
  },

  // =========================================================
  // 3. İÇ DONANIM BİRİMLERİ (49 - 72)
  // =========================================================
  {
    id: 'card-49',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Anakart (Motherboard) nedir ve bilgisayar kasası içinde ne görev üstlenir?',
    hint: '',
    explanation: [
      'İşlemci, RAM, ekran kartı ve disk gibi tüm donanım parçalarının üzerine takıldığı ana devre kartıdır.',
      'Üzerindeki veri yolları sayesinde tüm parçaların birbiriyle iletişim kurmasını sağlar.',
    ],
  },
  {
    id: 'card-50',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'İşlemci (CPU) neden bilgisayarın beyni olarak adlandırılır ve hızı hangi birimle ölçülür?',
    hint: '',
    explanation: [
      'Bilgisayardaki tüm matematiksel hesaplamaları, mantıksal karşılaştırmaları ve yönetim işlerini CPU yaptığı için beyin sayılır.',
      'Çalışma hızı saniyedeki işlem döngüsünü gösteren Gigahertz (GHz) birimiyle ölçülür.',
    ],
  },
  {
    id: 'card-51',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'RAM (Rastgele Erişimli Bellek) ne işe yarar ve neden "geçici bellek" olarak tanımlanır?',
    hint: '',
    explanation: [
      'O anda açık olan işletim sistemini ve programların verilerini çok yüksek hızda tutar.',
      'Elektrik kesildiğinde veya bilgisayar kapatıldığında üzerindeki tüm bilgiler silindiği için geçici (uçucu) bellek denir.',
    ],
  },
  {
    id: 'card-52',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'ROM (Salt Okunur Bellek) nedir ve RAM’den en önemli farkı nedir?',
    hint: '',
    explanation: [
      'Bilgisayarın açılış komutlarını (BIOS/UEFI) saklayan kalıcı dahili bellektir.',
      'RAM’in aksine elektrik kesilse bile içindeki veriler silinmez ve kullanıcı tarafından günlük olarak değiştirilmez.',
    ],
  },
  {
    id: 'card-53',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Ekran Kartı (GPU) bilgisayarda ne iş yapar ve monitöre hangi portlarla bağlanır?',
    hint: '',
    explanation: [
      'Görüntü ve 3D grafik verilerini işleyerek monitörde görüntü oluşmasını sağlar.',
      'Genellikle HDMI, DisplayPort (DP) veya eski sistemlerde VGA/DVI kablolarıyla monitöre bağlanır.',
    ],
  },
  {
    id: 'card-54',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Sabit Disk (HDD) ile SSD (Katı Hal Sürücüsü) arasındaki başlıca farklar nelerdir?',
    hint: '',
    explanation: [
      'HDD içinde dönen manyetik plakalar ve mekanik okuma kafası bulunur; ekonomiktir ama yavaştır ve sarsıntıya hassastır.',
      'SSD ise hareketli parça içermez (flaş bellek kullanır); çok hızlıdır, tamamen sessizdir ve darbelere dayanıklıdır.',
    ],
  },
  {
    id: 'card-55',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Güç Kaynağı (PSU) bilgisayarda hangi hayati görevi yerine getirir?',
    hint: '',
    explanation: [
      'Prizden gelen yüksek voltajlı alternatif akımı (AC), bilgisayar parçalarının zarar görmeden kullanacağı düşük voltajlı doğru akıma (DC) çevirir.',
      'Tüm iç donanım bileşenlerine dengeli elektrik dağıtır; gücü Watt (W) ile ifade edilir.',
    ],
  },
  {
    id: 'card-56',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Anakart üzerindeki küçük düğme pil (BIOS / CMOS Pili) ne işe yarar?',
    hint: '',
    explanation: [
      'Bilgisayar kapalıyken veya fişi prizden çekiliyken sistem saatinin, tarihin ve özel BIOS ayarlarının korunmasını sağlar.',
      'Bu pil (CR2032) bittiğinde bilgisayar her açılışta saati ve tarihi sıfırlar.',
    ],
  },
  {
    id: 'card-57',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Ses Kartının içinde bulunan DAC ve ADC dönüştürücüleri ne iş yapar?',
    hint: '',
    explanation: [
      'DAC (Dijital-Analog): Bilgisayardaki dijital ses dosyalarını hoparlörden duyacağımız analog ses dalgalarına çevirir.',
      'ADC (Analog-Dijital): Mikrofondan gelen insan sesini bilgisayarın kaydedebileceği dijital veriye dönüştürür.',
    ],
  },
  {
    id: 'card-58',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'İşlemci soğutucusu takılırken araya neden mutlaka "termal macun" sürülür?',
    hint: '',
    explanation: [
      'İşlemci yüzeyi ile soğutucu metal blok arasında gözle görülmeyen mikro boşluklar bulunur.',
      'Termal macun bu boşlukları doldurarak ısının soğutucuya çok daha hızlı aktarılmasını sağlar ve işlemcinin aşırı ısınmasını önler.',
    ],
  },
  {
    id: 'card-59',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'SATA SSD ile NVMe M.2 SSD arasında bağlantı ve hız açısından ne fark vardır?',
    hint: '',
    explanation: [
      'SATA SSD anakarta kabloyla bağlanır ve ortalama 500–550 MB/s hıza ulaşır.',
      'NVMe M.2 SSD ise kablo olmadan doğrudan anakart yuvasına takılır ve 3.000–7.000+ MB/s gibi kat kat yüksek hızlar sunar.',
    ],
  },
  {
    id: 'card-60',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'CD, DVD ve Blu-ray disklerin depolama kapasiteleri yaklaşık ne kadardır?',
    hint: '',
    explanation: [
      'CD yaklaşık 700 MB, standart DVD yaklaşık 4,7 GB ve tek katmanlı Blu-ray yaklaşık 25 GB veri saklar.',
      'Üçü de lazer ışını ile okunan optik depolama medyalarıdır.',
    ],
  },
  {
    id: 'card-61',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Bilgisayar açıldığında fanlar dönüyor ama ekrana görüntü gelmiyorsa ilk olarak hangi iki iç parça kontrol edilmelidir?',
    hint: '',
    explanation: [
      'Öncelikle RAM modülleri ve ekran kartı bağlantıları kontrol edilmelidir.',
      'Yerinden oynamış veya yuvasına tam oturmamış RAM ya da ekran kartı ekrana görüntü gitmesini engeller.',
    ],
  },
  {
    id: 'card-62',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Aynı anda çok sayıda program açıldığında RAM kapasitesi dolarsa bilgisayarda nasıl bir durum yaşanır?',
    hint: '',
    explanation: [
      'Bilgisayar belirgin şekilde yavaşlar ve takılmalar başlar.',
      'Çünkü işletim sistemi RAM yetmediğinde yavaş olan SSD/HDD diskini geçici "Sanal Bellek" olarak kullanmaya başlar.',
    ],
  },
  {
    id: 'card-63',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Bir işlemcinin 3,6 GHz hızında çalışması neyi ifade eder?',
    hint: '',
    explanation: [
      'İşlemcinin saniyede 3,6 milyar saat döngüsü (işlem çevrimi) gerçekleştirebildiğini ifade eder.',
      '1 GHz, saniyede 1 milyar çevrim anlamına gelir.',
    ],
  },
  {
    id: 'card-64',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Bir işlemcinin 4 çekirdekli (Quad-Core) olması bilgisayara ne kazandırır?',
    hint: '',
    explanation: [
      'Aynı anda birden fazla görevi paralel yürütebilecek 4 fiziksel işlem birimi (çekirdek) sunar.',
      'Bu sayede birden fazla program açıkken bilgisayar akıcı şekilde çalışır.',
    ],
  },
  {
    id: 'card-65',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Elektrik kesildiğinde RAM’deki veriler silinirken SSD veya HDD’deki dosyalar neden silinmez?',
    hint: '',
    explanation: [
      'RAM verileri tutmak için sürekli elektrik enerjisine ihtiyaç duyan geçici bellektir.',
      'SSD ve HDD ise verileri kalıcı yongalarda veya manyetik plakalar üzerinde sakladığı için elektrik kesilse bile dosyaları korur.',
    ],
  },
  {
    id: 'card-66',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Bilgisayar her açıldığında tarih ve saat sıfırlanıyorsa hangi küçük parça bitmiş olabilir?',
    hint: '',
    explanation: [
      'Anakart üzerindeki BIOS / CMOS pili (CR2032) bitmiştir.',
      'Yeni bir CR2032 düğme pil takılarak sorun kolayca çözülür.',
    ],
  },
  {
    id: 'card-67',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'İşlemcinin içinde matematiksel hesaplamaları ve mantıksal karşılaştırmaları yapan alt birimin adı nedir?',
    hint: '',
    explanation: [
      'Aritmetik Mantık Birimi (ALU — Arithmetic Logic Unit) adı verilir.',
    ],
  },
  {
    id: 'card-68',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'İşlemcinin sık kullandığı verilere RAM’den bile çok daha hızlı erişmesini sağlayan dahili belleğe ne denir?',
    hint: '',
    explanation: [
      'Ön Bellek (Cache) denir.',
      'İşlemcinin doğrudan içinde yer alır ve L1, L2, L3 seviyelerinden oluşur.',
    ],
  },
  {
    id: 'card-69',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Masaüstü bir bilgisayarda HDD yerine SSD takıldığında günlük kullanımda hangi farklar hissedilir?',
    hint: '',
    explanation: [
      'İşletim sistemi ve programlar saniyeler içinde açılır, dosya kopyalama hızlanır ve sistem tamamen sessiz çalışır.',
    ],
  },
  {
    id: 'card-70',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Bilgisayar kasasında prizden gelen elektriği donanımların kullanacağı düşük voltaja çeviren birim hangisidir?',
    hint: '',
    explanation: [
      'Güç Kaynağı (PSU — Power Supply Unit) birimidir.',
    ],
  },
  {
    id: 'card-71',
    category: 'ic_donanim',
    cardType: 'question',
    term: '3D oyunlar, video düzenleme ve grafik tasarım işlemlerini hızlandırmak için hangi donanımın güçlü olması gerekir?',
    hint: '',
    explanation: [
      'Kendi grafik işlemcisine (GPU) ve video belleğine (VRAM) sahip Harici Ekran Kartının güçlü olması gerekir.',
    ],
  },
  {
    id: 'card-72',
    category: 'ic_donanim',
    cardType: 'question',
    term: 'Anakartın standart boyutları olan ATX, Micro-ATX ve Mini-ITX arasından en küçük olanı hangisidir?',
    hint: '',
    explanation: [
      'Mini-ITX en küçük anakart standardıdır ve kompakt küçük kasalar için tasarlanmıştır.',
    ],
  },

  // =========================================================
  // 4. DIŞ DONANIM BİRİMLERİ (73 - 96)
  // =========================================================
  {
    id: 'card-73',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Giriş birimi ne demektir? Günlük hayattan dört örnek veriniz?',
    hint: '',
    explanation: [
      'Kullanıcıdan veya dış ortamdan aldığı veri ve komutları bilgisayara aktaran dış donanımlardır.',
      'Örnekler: Klavye, fare, mikrofon, tarayıcı (scanner), web kamera, barkod okuyucu.',
    ],
  },
  {
    id: 'card-74',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Çıkış birimi ne demektir? Görsel ve işitsel örneklere dörder örnek veriniz?',
    hint: '',
    explanation: [
      'Bilgisayarın işlediği verileri kullanıcının görebileceği, duyabileceği veya kâğıt üzerinde alabileceği hale getiren birimlerdir.',
      'Örnekler: Monitör, yazıcı, projeksiyon cihazı, hoparlör, kulaklık.',
    ],
  },
  {
    id: 'card-75',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Hem giriş hem çıkış birimi olarak çalışan donanımlara üç örnek veriniz?',
    hint: '',
    explanation: [
      'Bilgisayarla çift yönlü veri alışverişi yapabilen cihazlardır.',
      'Örnekler: Dokunmatik ekran, akıllı tahta, modem, USB flash bellek ve çok fonksiyonlu yazıcı (tarayıcı+yazıcı).',
    ],
  },
  {
    id: 'card-76',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Farelerde (Mouse) belirtilen DPI değeri neyi ifade eder?',
    hint: '',
    explanation: [
      'DPI (Dots Per Inch), farenin hareket hassasiyetini ifade eder.',
      'DPI değeri yükseldikçe fareyi masada çok az hareket ettirdiğinizde bile ekrandaki imleç daha hızlı ve uzun mesafe gider.',
    ],
  },
  {
    id: 'card-77',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Q Klavye ile F Klavye arasındaki temel fark nedir ve Türkçe için hangisi daha uygundur?',
    hint: '',
    explanation: [
      'Q Klavye dünyada en yaygın kullanılan evrensel harf dizilimidir.',
      'F Klavye ise Türkçedeki harflerin kullanım sıklığına göre özel tasarlanmıştır; Türkçe on parmak hızlı yazım için F Klavye daha uygundur.',
    ],
  },
  {
    id: 'card-78',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Tarayıcı (Scanner) ile Yazıcı (Printer) arasındaki işlev farkı nedir?',
    hint: '',
    explanation: [
      'Yazıcı; bilgisayardaki dijital belge ve resimleri kâğıda basan bir ÇIKIŞ birimidir.',
      'Tarayıcı ise kâğıt üzerindeki fiziksel belgeleri okuyup dijital ortamda bilgisayara aktaran bir GİRİŞ birimidir.',
    ],
  },
  {
    id: 'card-79',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Monitörlerde bulunan TN, IPS ve VA panel türlerinin öne çıkan özellikleri nelerdir?',
    hint: '',
    explanation: [
      'TN Panel: Çok hızlı tepki süresi sunar ancak görüş açısı dardır.',
      'IPS Panel: En doğru renkleri ve en geniş görüş açısını (178°) verir; tasarım ve genel kullanım için idealdir.',
      'VA Panel: Çok yüksek kontrast oranı ve derin siyahlar sunar.',
    ],
  },
  {
    id: 'card-80',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Görüntü aktarımında kullanılan VGA, HDMI ve DisplayPort bağlantıları arasındaki fark nedir?',
    hint: '',
    explanation: [
      'VGA: Eski nesil analog porttur ve yalnızca görüntü sinyali taşır.',
      'HDMI ve DisplayPort (DP): Dijital bağlantı sağlar; tek kablo üzerinden hem yüksek çözünürlüklü görüntü hem de ses taşır.',
    ],
  },
  {
    id: 'card-81',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Başlıca yazıcı çeşitleri nelerdir ve hangi amaçlarla kullanılırlar?',
    hint: '',
    explanation: [
      'Mürekkep Püskürtmeli: Renkli ev/ofis belgeleri ve fotoğraf baskısı için uygundur.',
      'Lazer Yazıcı: Toz toner ve ısı kullanır; çok hızlıdır ve yoğun baskıda ekonomiktir.',
      'Termal Yazıcı: Isıya duyarlı kâğıda mürekkepsiz hızlı fiş basar (Market kasaları).',
    ],
  },
  {
    id: 'card-82',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Grafik tablet nedir ve kalemleri neden genellikle pil veya şarj gerektirmez?',
    hint: '',
    explanation: [
      'Özel kalemiyle yapılan çizim ve basınç hareketlerini bilgisayara aktaran dijital çizim giriş birimidir.',
      'EMR (Elektromanyetik Rezonans) teknolojisi sayesinde tablet kaleme kablosuz enerji gönderir, bu yüzden kalem pilsiz çalışır.',
    ],
  },
  {
    id: 'card-83',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Büyük SD kartların kenarındaki "Lock" anahtarı ne işe yarar?',
    hint: '',
    explanation: [
      'Lock anahtarı kilit konumuna (aşağı) indirildiğinde kart yazmaya karşı kilitlenir.',
      'Bu durumda kartın içindeki dosyalar okunabilir ancak yeni dosya eklenemez veya mevcut dosyalar silinemez.',
    ],
  },
  {
    id: 'card-84',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Ekranlarda Piksel ve Çözünürlük kavramları ne anlama gelir?',
    hint: '',
    explanation: [
      'Piksel, ekrandaki görüntüyü oluşturan en küçük renkli ışık noktasıdır.',
      'Çözünürlük (Örn: 1920×1080 Full HD) ise ekrandaki yatay ve dikey piksel sayısını gösterir; sayı arttıkça görüntü netleşir.',
    ],
  },
  {
    id: 'card-85',
    category: 'dis_donanim',
    cardType: 'question',
    term: '1 inç = 2,54 cm olduğuna göre, 32 inç büyüklüğündeki bir ekranın çapraz uzunluğu kaç cm’dir?',
    hint: '',
    explanation: [
      '32 inç ekranın çapraz uzunluğu 81,28 cm’dir.',
      'Ekran boyutu sol alt köşeden sağ üst köşeye çapraz ölçülür: 32 × 2,54 = 81,28 cm.',
    ],
  },
  {
    id: 'card-86',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Bir monitörün 144 Hz yenileme hızına sahip olması ne anlama gelir?',
    hint: '',
    explanation: [
      'Ekranın görüntüyü saniyede 144 kez yenileyebildiği anlamına gelir.',
      'Yenileme hızı (Hz) yükseldikçe hareketli sahneler daha akıcı görünür ve göz yorgunluğu azalır.',
    ],
  },
  {
    id: 'card-87',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Akıllı telefon ve tabletlerdeki kapasitif dokunmatik ekranlar parmağımızı nasıl algılar?',
    hint: '',
    explanation: [
      'İnsan parmağı elektrik iletkeni olduğu için ekrana dokunduğunda yüzeydeki elektrostatik kapasiteyi değiştirir; ekran bu değişimi algılar.',
      'Bu sayede baskı uygulamadan çoklu dokunma (multi-touch) hareketleri yapılabilir.',
    ],
  },
  {
    id: 'card-88',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Lazer yazıcılar kâğıda baskı yaparken hangi temel teknolojiyi kullanır?',
    hint: '',
    explanation: [
      'Lazer ışınıyla tambur üzerinde elektrostatik yük oluşturur, toz toneri kâğıda aktarır ve ısıtıcı (fuser) ile kâğıda sabitler.',
    ],
  },
  {
    id: 'card-89',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Market kasalarında fiş kesen ve hiç mürekkep veya toner kullanmayan yazıcı türü hangisidir?',
    hint: '',
    explanation: [
      'Termal Yazıcıdır.',
      'Isıya duyarlı özel termal kâğıda ısı uygulayarak sessiz ve hızlı şekilde yazı basar.',
    ],
  },
  {
    id: 'card-90',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Sınıfımızdaki akıllı tahta yalnızca giriş birimi mi, yoksa hem giriş hem çıkış birimi midir? Neden?',
    hint: '',
    explanation: [
      'Hem giriş hem çıkış birimidir.',
      'Dokunmatik yüzeyiyle komut aldığı için giriş, bilgisayardaki görüntüyü ekrana yansıttığı için çıkış birimidir.',
    ],
  },
  {
    id: 'card-91',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Eski mavi uçlu VGA kablosu ile HDMI kablosu arasındaki en önemli fark nedir?',
    hint: '',
    explanation: [
      'VGA analog sinyal kullanır ve yalnızca görüntü taşır; ses aktarmaz.',
      'HDMI ise dijitaldir ve tek bir kabloyla hem yüksek çözünürlüklü görüntü hem de ses taşır.',
    ],
  },
  {
    id: 'card-92',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'USB belleğin içindeki dosyaların bozulmaması için bilgisayardan çıkarmadan önce hangi işlem yapılmalıdır?',
    hint: '',
    explanation: [
      'Görev çubuğundan "Donanımı Güvenle Kaldır" seçeneğine tıklanıp onay verildikten sonra çıkarılmalıdır.',
      'Veri aktarımı devam ederken belleği doğrudan çekmek dosyaların bozulmasına yol açabilir.',
    ],
  },
  {
    id: 'card-93',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Mimari planlar, haritalar veya büyük afişler basmak için kullanılan dev boyutlu çizim yazıcısına ne ad verilir?',
    hint: '',
    explanation: [
      'Çizici (Plotter) adı verilir.',
    ],
  },
  {
    id: 'card-94',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Fotoğraf ve grafik tasarımı yapacak bir kişi TN, IPS ve VA panellerinden hangisini tercih etmelidir?',
    hint: '',
    explanation: [
      'En gerçekçi renkleri ve geniş bakış açısını sunduğu için IPS Panel tercih etmelidir.',
    ],
  },
  {
    id: 'card-95',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Kâğıt üzerindeki bir diplomayı veya fotoğrafı bilgisayara dijital dosya olarak aktarmak için hangi cihaz kullanılır?',
    hint: '',
    explanation: [
      'Tarayıcı (Scanner) kullanılır.',
    ],
  },
  {
    id: 'card-96',
    category: 'dis_donanim',
    cardType: 'question',
    term: 'Bir SD hafıza kartına yeni dosya atılamıyor ve içindekiler silinemiyorsa ilk olarak ne kontrol edilmelidir?',
    hint: '',
    explanation: [
      'Kartın yan kenarındaki "Lock" (yazma koruma) sürgüsünün kilitli konumda olup olmadığı kontrol edilmelidir.',
    ],
  },

  // =========================================================
  // 5. AĞ, YAZILIM, BIOS VE İŞLETİM SİSTEMİ (97 - 120)
  // =========================================================
  {
    id: 'card-97',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Ağdaki bir cihazın IP Adresi ile MAC Adresi arasındaki fark nedir?',
    hint: '',
    explanation: [
      'IP Adresi: Cihazın ağdaki mantıksal konum adresidir; bağlanılan ağa göre değişebilir (Örn: 192.168.1.25).',
      'MAC Adresi: Ağ kartına fabrikada verilen benzersiz ve değişmez fiziksel donanım kimliğidir (Örn: 00:1A:2B:3C:4D:5E).',
    ],
  },
  {
    id: 'card-98',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Sistem Yazılımı ile Uygulama Yazılımı arasındaki farkı örneklerle açıklayınız?',
    hint: '',
    explanation: [
      'Sistem Yazılımı: Donanımı yöneten ve diğer programların çalışmasını sağlayan temel yazılımlardır (Windows, Linux, Pardus, Sürücüler).',
      'Uygulama Yazılımı: Kullanıcının günlük veya mesleki işlerini yapmak için kullandığı programlardır (Word, Chrome, Photoshop).',
    ],
  },
  {
    id: 'card-99',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Aygıt Sürücüsü (Driver) nedir ve bilgisayara neden yüklenir?',
    hint: '',
    explanation: [
      'Yazıcı, ekran kartı, ses kartı veya ağ adaptörü gibi donanımların işletim sistemi tarafından tanınıp sorunsuz çalışmasını sağlayan yardımcı yazılımdır.',
      'Donanım ile işletim sistemi arasında adeta bir tercüman gibi köprü kurar.',
    ],
  },
  {
    id: 'card-100',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'BIOS / UEFI nedir ve bilgisayar açılırken hangi görevleri yapar?',
    hint: '',
    explanation: [
      'Bilgisayarın güç düğmesine basıldığında donanımları test eden (POST) ve işletim sistemini başlatan temel yazılımdır.',
      'Açılışta Del, F2 veya F10 tuşlarıyla girilir; tarih/saat ve başlatma (Boot) sırası buradan ayarlanır.',
    ],
  },
  {
    id: 'card-101',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Alt + Tab ve F2 tuşları Windows’ta hangi işlemleri hızlıca yapmamızı sağlar?',
    hint: '',
    explanation: [
      'Alt + Tab: Açık olan pencereler veya programlar arasında hızlıca geçiş yapar.',
      'F2: Seçili olan dosya veya klasörün adını yeniden adlandırmamızı sağlar.',
    ],
  },
  {
    id: 'card-102',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'LAN, Wi-Fi ve WAN ağ türleri kapsama alanı bakımından nasıl ayrılır?',
    hint: '',
    explanation: [
      'LAN (Yerel Alan Ağı): Ev, okul veya ofis gibi dar alanlardaki kablolu ağdır.',
      'Wi-Fi: Radyo dalgalarıyla kablosuz yerel ağ bağlantısı sunar.',
      'WAN (Geniş Alan Ağı): Şehirleri ve ülkeleri birbirine bağlayan büyük ağdır (En büyük örneği İnternet’tir).',
    ],
  },
  {
    id: 'card-103',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Açık Kaynak Kodlu Yazılım ile Kapalı Kaynak Kodlu Yazılım arasındaki fark nedir?',
    hint: '',
    explanation: [
      'Açık Kaynak: Kaynak kodu herkese açıktır, incelenip geliştirilebilir ve genellikle ücretsizdir (Linux, Pardus, LibreOffice).',
      'Kapalı Kaynak: Kaynak kodu gizlidir, üretici firma kontrolündedir ve lisanslıdır (Windows, macOS, MS Office).',
    ],
  },
  {
    id: 'card-104',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Format atarken kullanılan ISO dosyası ve Rufus programı ne işe yarar?',
    hint: '',
    explanation: [
      'ISO Dosyası: Bir işletim sisteminin tüm kurulum dosyalarını tek bir kalıp dosyada tutan disk görüntüsüdür.',
      'Rufus: Bu ISO dosyasını USB belleğe yazdırarak bilgisayarı USB’den başlatılabilir (Bootable) hale getiren araçtır.',
    ],
  },
  {
    id: 'card-105',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Disk biçimlendirmede kullanılan NTFS ve FAT32 dosya sistemleri arasındaki temel fark nedir?',
    hint: '',
    explanation: [
      'NTFS modern Windows disklerinde kullanılır; yüksek güvenlik sunar ve 4 GB’tan büyük tek dosyaları destekler.',
      'FAT32 pek çok cihazla uyumludur ancak içine tek parça halinde 4 GB’tan büyük dosya kopyalanamaz.',
    ],
  },
  {
    id: 'card-106',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Bir dosyanın sonundaki .docx, .xlsx, .pptx ve .mp4 uzantıları hangi tür dosyaları belirtir?',
    hint: '',
    explanation: [
      '.docx: Metin belgesi (Word) | .xlsx: Hesap tablosu (Excel).',
      '.pptx: Sunum dosyası (PowerPoint) | .mp4: Video dosyası.',
    ],
  },
  {
    id: 'card-107',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Görev Yöneticisi (Task Manager) nedir ve hangi durumlarda kullanılır?',
    hint: '',
    explanation: [
      'Bilgisayarda o anda çalışan programları, işlemci (CPU), bellek (RAM) ve disk kullanımını anlık olarak izleyen araçtır.',
      'Kilitlenen veya yanıt vermeyen programları kapatmak ve başlangıç uygulamalarını yönetmek için kullanılır.',
    ],
  },
  {
    id: 'card-108',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Ev ve ofislerde kullanılan Modem ve Router (Yönlendirici) cihazlarının görevleri nelerdir?',
    hint: '',
    explanation: [
      'Modem: İnternet servis sağlayıcısından gelen sinyali bilgisayarların anlayacağı dijital veriye çevirir.',
      'Router (Yönlendirici): Bu internet bağlantısını ağdaki bilgisayar, telefon ve tabletlere kablolu veya Wi-Fi ile dağıtır.',
    ],
  },
  {
    id: 'card-109',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Geçerli bir IPv4 adresi nasıl yazılır? Doğru bir örnek verir misiniz?',
    hint: '',
    explanation: [
      'Noktalarla ayrılmış 4 sayı grubundan oluşur ve her sayı 0 ile 255 arasında olmalıdır.',
      'Doğru örnek: 192.168.1.25 (256 ve üzerindeki sayılar geçersizdir).',
    ],
  },
  {
    id: 'card-110',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Bir ağ kartının MAC adresi nasıl yazılır? Doğru bir örnek veriniz?',
    hint: '',
    explanation: [
      '0–9 rakamları ve A–F harflerinden (onaltılık sistem) oluşan ikişer haneli 6 gruptan oluşur; aralarına iki nokta veya tire konur.',
      'Örnek: 00:1A:2B:3C:4D:5E.',
    ],
  },
  {
    id: 'card-111',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Disk Yönetimi’nde mevcut bir diskten boş alan ayırıp yeni bir bölüm (D: vb.) açmak için ilk hangi işlem yapılır?',
    hint: '',
    explanation: [
      'Öncelikle mevcut disk bölümü üzerinde sağ tıklanıp "Birimi Küçült (Shrink Volume)" işlemi yapılır.',
      'Ortaya çıkan ayrılmamış alandan "Yeni Basit Birim" seçilerek yeni sürücü harfi atanır.',
    ],
  },
  {
    id: 'card-112',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Masaüstü işletim sistemleri ile mobil işletim sistemlerine ikişer örnek verir misiniz?',
    hint: '',
    explanation: [
      'Masaüstü İşletim Sistemleri: Windows, macOS, Linux, Pardus.',
      'Mobil İşletim Sistemleri: Android, iOS, HarmonyOS.',
    ],
  },
  {
    id: 'card-113',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'TÜBİTAK tarafından geliştirilen Türkiye’nin yerli ve açık kaynak kodlu işletim sisteminin adı nedir?',
    hint: '',
    explanation: [
      'Pardus işletim sistemidir.',
      'Linux tabanlı olup okullardaki akıllı tahtalarda ve pek çok kamu kurumunda ücretsiz olarak kullanılmaktadır.',
    ],
  },
  {
    id: 'card-114',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Bilgisayardan kısa süreliğine ayrılırken ekranı anında kilitlemek için hangi klavye kısayolu kullanılır?',
    hint: '',
    explanation: [
      'Windows + L kısayolu kullanılır.',
      'Bu tuşlara basıldığında oturum kapanmaz, açık programlar korunur ama ekran şifre ister.',
    ],
  },
  {
    id: 'card-115',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Bir program donup yanıt vermediğinde Görev Yöneticisi’ni doğrudan açan klavye kısayolu hangisidir?',
    hint: '',
    explanation: [
      'Ctrl + Shift + Esc kısayolu kullanılır.',
    ],
  },
  {
    id: 'card-116',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'FAT32 ile biçimlendirilmiş bir USB belleğe 6 GB büyüklüğünde tek bir video dosyası neden kopyalanamaz?',
    hint: '',
    explanation: [
      'Çünkü FAT32 dosya sistemi tek bir dosyada en fazla 4 GB boyutunu destekler.',
      '4 GB’tan büyük dosyalar atabilmek için USB bellek NTFS veya exFAT olarak biçimlendirilmelidir.',
    ],
  },
  {
    id: 'card-117',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Bir belgeyi farklı cihazlarda yazı tipi ve sayfa düzeni bozulmadan paylaşmak için hangi dosya formatı tercih edilir?',
    hint: '',
    explanation: [
      'PDF (.pdf) formatı tercih edilir.',
      'PDF dosyaları telefon, tablet ve bilgisayarlarda aynı görünümü korur.',
    ],
  },
  {
    id: 'card-118',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Windows’ta seçili bir dosya veya klasörün adını hızlıca değiştirmek için hangi fonksiyon tuşuna basılır?',
    hint: '',
    explanation: [
      'F2 tuşuna basılır.',
    ],
  },
  {
    id: 'card-119',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'İnternet ve ağ kablosunu bilgisayara takmak için kullanılan 8 pinli standart soketin adı nedir?',
    hint: '',
    explanation: [
      'RJ-45 (Ethernet) konnektörü adı verilir.',
    ],
  },
  {
    id: 'card-120',
    category: 'ag_yazilim_bios',
    cardType: 'question',
    term: 'Format atarken hazırlanan USB belleğin bilgisayar tarafından ilk sırada okunması için hangi ayar değiştirilir?',
    hint: '',
    explanation: [
      'BIOS/UEFI menüsünden "Boot Order / Boot Priority" (Başlatma Sırası) ayarı USB bellek ilk sırada olacak şekilde değiştirilir.',
    ],
  },

  // =========================================================
  // 6. WINDOWS 10 İŞLETİM SİSTEMİ KULLANIMI (121 - 160)
  // =========================================================
  {
    id: 'card-121',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10 açıldığında karşımıza gelen ve üzerinde simgelerin bulunduğu ana ekrana ne ad verilir?',
    hint: '',
    explanation: [
      'Masaüstü (Desktop) adı verilir.',
      'Kullanıcılar sık kullandıkları dosya, klasör ve program kısayollarını masaüstüne yerleştirebilir.',
    ],
  },
  {
    id: 'card-122',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da ekranın en altında yer alan, Başlat düğmesi ile saat-tarih bilgisini barındıran şeridin adı nedir?',
    hint: '',
    explanation: [
      'Görev Çubuğu (Taskbar) adı verilir.',
      'Açık programlar ve sabitlenen uygulamalar da bu çubuk üzerinde görünür.',
    ],
  },
  {
    id: 'card-123',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da tüm yüklü programlara, Ayarlara ve Kapatma seçeneklerine ulaşmak için sol alt köşedeki hangi düğmeye basılır?',
    hint: '',
    explanation: [
      'Başlat (Start) düğmesine (Windows logosu) basılır.',
      'Klavyedeki Windows tuşuna basarak da aynı menüyü açabiliriz.',
    ],
  },
  {
    id: 'card-124',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da silinen dosya ve klasörler kalıcı olarak silinmeden önce geçici olarak nereye gider?',
    hint: '',
    explanation: [
      'Geri Dönüşüm Kutusu’na (Recycle Bin) gider.',
      'Yanlışlıkla sildiğimiz bir dosyayı Geri Dönüşüm Kutusu’nu açıp "Geri Yükle" diyerek kurtarabiliriz.',
    ],
  },
  {
    id: 'card-125',
    category: 'windows_10',
    cardType: 'question',
    term: 'Bir dosyayı Geri Dönüşüm Kutusu’na hiç göndermeden kalıcı olarak silmek için hangi tuşlar kullanılır?',
    hint: '',
    explanation: [
      'Shift + Delete tuşlarına aynı anda basılır.',
      'Bu yöntemle silinen dosyalar Geri Dönüşüm Kutusu’nda görünmez, doğrudan silinir.',
    ],
  },
  {
    id: 'card-126',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da bilgisayarımızdaki C:, D: sürücülerini ve belgeleri görüntülemek için hangi program kullanılır?',
    hint: '',
    explanation: [
      'Dosya Gezgini (File Explorer) veya masaüstündeki "Bu Bilgisayar" simgesi kullanılır.',
      'Klavyede Windows + E tuşlarıyla Dosya Gezgini’ni anında açabiliriz.',
    ],
  },
  {
    id: 'card-127',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da masaüstünde veya bir klasör içinde yeni bir klasör açmanın iki yolu nedir?',
    hint: '',
    explanation: [
      '1. Boş bir alana sağ tıklayıp "Yeni > Klasör" seçeneğine tıklamak.',
      '2. Klavyede Ctrl + Shift + N kısayoluna basmak.',
    ],
  },
  {
    id: 'card-128',
    category: 'windows_10',
    cardType: 'question',
    term: 'Bir dosya veya metni kopyalamak, kesmek ve yapıştırmak için kullanılan Windows kısayolları nelerdir?',
    hint: '',
    explanation: [
      'Ctrl + C: Kopyalar (orijinal dosya yerinde kalır).',
      'Ctrl + X: Keser (dosyayı başka yere taşımak için alır).',
      'Ctrl + V: Kopyalanan veya kesilen öğeyi hedef konuma yapıştırır.',
    ],
  },
  {
    id: 'card-129',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da yanlışlıkla yaptığımız son işlemi (örneğin dosya silme veya taşıma) geri almak için hangi kısayol kullanılır?',
    hint: '',
    explanation: [
      'Ctrl + Z kısayolu kullanılır.',
      'Bir işlemi ileri almak (yinelemek) için ise Ctrl + Y tuşlarına basılır.',
    ],
  },
  {
    id: 'card-130',
    category: 'windows_10',
    cardType: 'question',
    term: 'Bir klasörün içindeki tüm dosya ve klasörleri tek seferde seçmek için hangi tuş kombinasyonuna basılır?',
    hint: '',
    explanation: [
      'Ctrl + A tuşlarına basılır ("All" = Tümü anlamına gelir).',
    ],
  },
  {
    id: 'card-131',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da bir pencerenin sağ üst köşesinde bulunan "-", "□" ve "X" simgeleri sırasıyla ne işe yarar?',
    hint: '',
    explanation: [
      '- (Simge Durumuna Küçült): Pencereyi kapatmadan görev çubuğuna indirir.',
      '□ (Ekranı Kapla / Küçült): Pencereyi tam ekran yapar veya eski boyutuna döndürür.',
      'X (Kapat): Açık olan pencereyi veya programı tamamen kapatır.',
    ],
  },
  {
    id: 'card-132',
    category: 'windows_10',
    cardType: 'question',
    term: 'Çok sayıda pencere açıkken tek bir dokunuşla hepsini küçültüp masaüstünü görmek için hangi kısayol kullanılır?',
    hint: '',
    explanation: [
      'Windows + D tuşlarına basılır (veya görev çubuğunun en sağ köşesindeki ince çizgiye tıklanır).',
      'Tekrar Windows + D’ye basılırsa pencereler geri açılır.',
    ],
  },
  {
    id: 'card-133',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da "Ayarlar" penceresini en hızlı şekilde açmak için hangi klavye kısayolu kullanılır?',
    hint: '',
    explanation: [
      'Windows + I tuşlarına aynı anda basılır (Başlat menüsündeki dişli çark simgesinden de açılabilir).',
    ],
  },
  {
    id: 'card-134',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da masaüstü arka plan resmini (duvar kâğıdını) ve renk temasını nereden değiştiririz?',
    hint: '',
    explanation: [
      'Masaüstünde boş bir yere sağ tıklayıp "Kişiselleştir" seçilerek veya Ayarlar > Kişiselleştirme bölümünden değiştirilir.',
    ],
  },
  {
    id: 'card-135',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da gece çalışırken gözleri yormaması için açık tema yerine hangi tema modu açılabilir?',
    hint: '',
    explanation: [
      'Koyu Mod (Dark Mode) açılabilir; Ayarlar > Kişiselleştirme > Renkler bölümünden seçilir.',
      'Ayrıca akşamları mavi ışığı azaltan "Gece Işığı" özelliği de kullanılabilir.',
    ],
  },
  {
    id: 'card-136',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da ekran görüntüsü almak (Ekran Alıntısı) için kullanılan pratik klavye kısayolu nedir?',
    hint: '',
    explanation: [
      'Windows + Shift + S kısayolu kullanılır; ekranın istenen bölgesi seçilip panoya kopyalanır.',
      'Ayrıca PrtScn (Print Screen) tuşu veya "Ekran Alıntısı Aracı" da kullanılabilir.',
    ],
  },
  {
    id: 'card-137',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da görev çubuğunun en sağında bulunan ve bildirimleri, Wi-Fi ile Gece Işığı kısayollarını gösteren panelin adı nedir?',
    hint: '',
    explanation: [
      'İşlem Merkezi (Action Center) adı verilir.',
      'Windows + A kısayoluyla da hızlıca açılabilir.',
    ],
  },
  {
    id: 'card-138',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da bilgisayarı kapatma seçeneklerinden "Uyku (Sleep)" ile "Bilgisayarı Kapat (Shut Down)" arasındaki fark nedir?',
    hint: '',
    explanation: [
      'Uyku modu açık programları RAM’de bekletir ve tuşa basınca saniyeler içinde kaldığınız yerden devam etmenizi sağlar.',
      'Bilgisayarı Kapat ise tüm programları sonlandırıp elektrik tüketimini tamamen keser.',
    ],
  },
  {
    id: 'card-139',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da yeni bir program kurulduktan veya güncelleme yüklendikten sonra neden genellikle "Yeniden Başlat" seçilir?',
    hint: '',
    explanation: [
      'Sistem dosyalarının temiz şekilde yenilenmesi ve yapılan değişikliklerin aktifleşmesi için Yeniden Başlat (Restart) yapılır.',
    ],
  },
  {
    id: 'card-140',
    category: 'windows_10',
    cardType: 'question',
    term: 'Çok sık kullandığımız bir programı her seferinde aramamak için görev çubuğuna nasıl sabitleriz?',
    hint: '',
    explanation: [
      'Program simgesine sağ tıklayıp "Görev Çubuğuna Sabitle" seçeneğine tıklarız.',
      'Aynı yöntemle Başlat menüsüne de sabitleme yapılabilir.',
    ],
  },
  {
    id: 'card-141',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da iki farklı pencereyi (örneğin bir tarafta PDF, diğer tarafta Word) ekrana yan yana nasıl yaslarız?',
    hint: '',
    explanation: [
      'Pencerenin başlık çubuğundan tutup ekranın sol veya sağ kenarına sürükleyerek (Snap / Tutturma özelliği).',
      'Klavyede Windows + Sol Ok veya Windows + Sağ Ok tuşlarıyla da yapılabilir.',
    ],
  },
  {
    id: 'card-142',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da bir dosyayı veya programı hızlıca bulmak için görev çubuğundaki hangi araç kullanılır?',
    hint: '',
    explanation: [
      'Başlat düğmesinin hemen yanındaki Arama Kutusu (büyüteç simgesi) kullanılır.',
      'Windows tuşuna basıp doğrudan aranan kelimeyi yazmaya başlamak da aynı sonucu verir.',
    ],
  },
  {
    id: 'card-143',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da internet bağlantısı için kablosuz ağlara (Wi-Fi) nereden bağlanırız?',
    hint: '',
    explanation: [
      'Görev çubuğunun sağ alt köşesindeki Wi-Fi (veya internet) simgesine tıklanarak ağ seçilir ve parola girilir.',
    ],
  },
  {
    id: 'card-144',
    category: 'windows_10',
    cardType: 'question',
    term: 'Bilgisayarın ses düzeyini artırmak, azaltmak veya tamamen kapatmak için görev çubuğunun sağındaki hangi simge kullanılır?',
    hint: '',
    explanation: [
      'Hoparlör (Ses) simgesi kullanılır; kaydırıcıdan ses seviyesi ayarlanır veya simgeye basılarak ses kısılır.',
    ],
  },
  {
    id: 'card-145',
    category: 'windows_10',
    cardType: 'question',
    term: 'Masaüstündeki simgelerin çok büyük veya çok küçük görünmesi durumunda boyutlarını nasıl değiştiririz?',
    hint: '',
    explanation: [
      'Masaüstünde boş bir yere sağ tıklayıp "Görünüm" menüsünden Büyük, Orta veya Küçük simgeler seçilir.',
      'Ctrl tuşuna basılı tutarak farenin tekerleğini çevirmek de simge boyutunu büyütüp küçültür.',
    ],
  },
  {
    id: 'card-146',
    category: 'windows_10',
    cardType: 'question',
    term: 'Masaüstündeki dosyaların dağınık durmasını önlemek için isme veya tarihe göre nasıl düzenleriz?',
    hint: '',
    explanation: [
      'Masaüstünde boş bir alana sağ tıklayıp "Sıralama ölçütü" menüsünden Ad, Boyut, Öğe türü veya Değiştirme tarihi seçilir.',
    ],
  },
  {
    id: 'card-147',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da bilgisayara sonradan yüklediğimiz ve artık kullanmadığımız bir programı nasıl kaldırırız?',
    hint: '',
    explanation: [
      'Ayarlar > Uygulamalar > Uygulamalar ve özellikler bölümüne girip ilgili programı seçer ve "Kaldır" butonuna tıklarız.',
      'Denetim Masası > Program Kaldır üzerinden de aynı işlem yapılabilir.',
    ],
  },
  {
    id: 'card-148',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da birden fazla dosyayı tek bir sıkıştırılmış (.zip) klasörde toplamak için ne yapılır?',
    hint: '',
    explanation: [
      'Dosyalar seçildikten sonra sağ tıklanır ve "Gönder > Sıkıştırılmış (zip) klasör" seçeneğine tıklanır.',
      'Bu işlem dosyaların kapladığı alanı azaltır ve e-posta ile göndermeyi kolaylaştırır.',
    ],
  },
  {
    id: 'card-149',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da bilgisayarın güvenliğini sağlayan yerleşik antivirüs sisteminin adı nedir?',
    hint: '',
    explanation: [
      'Windows Güvenliği (Windows Defender) adı verilir.',
      'Ayarlar > Güncelleştirme ve Güvenlik > Windows Güvenliği bölümünden virüs taraması yapılabilir.',
    ],
  },
  {
    id: 'card-150',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’un yeni özellikler ve güvenlik yamaları almasını sağlayan güncelleme sistemi nereden açılır?',
    hint: '',
    explanation: [
      'Ayarlar > Güncelleştirme ve Güvenlik > Windows Update bölümünden "Güncelleştirmeleri denetle" butonuna tıklanır.',
    ],
  },
  {
    id: 'card-151',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da yazıları çok küçük gören bir kullanıcı ekranı büyütmek için hangi yerleşik aracı kullanabilir?',
    hint: '',
    explanation: [
      'Büyüteç (Magnifier) aracını kullanabilir.',
      'Klavyede Windows + Artı (+) tuşlarına basarak Büyüteç hızlıca açılabilir (Windows + Esc ile kapanır).',
    ],
  },
  {
    id: 'card-152',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da aynı anda açık pencereleri kuş bakışı görmek veya yeni bir Sanal Masaüstü açmak için hangi kısayol kullanılır?',
    hint: '',
    explanation: [
      'Windows + Tab (Görev Görünümü / Task View) tuşlarına basılır.',
      'Üst kısımdaki "+ Yeni masaüstü" butonuyla ders ve kişisel işler için ayrı çalışma alanları oluşturulabilir.',
    ],
  },
  {
    id: 'card-153',
    category: 'windows_10',
    cardType: 'question',
    term: 'Dosya Gezgini’nde dosyaların sonundaki ".pdf", ".jpg", ".docx" gibi uzantıları görünür yapmak için hangi sekme kullanılır?',
    hint: '',
    explanation: [
      'Dosya Gezgini’nin üst menüsündeki "Görünüm" sekmesine girip "Dosya adı uzantıları" kutucuğu işaretlenir.',
    ],
  },
  {
    id: 'card-154',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da bir belgeye veya web sayfasına sağ tıklamadan sadece ardışık tıklamalarla seçim yaparken "Ctrl" tuşu ne işe yarar?',
    hint: '',
    explanation: [
      'Ctrl tuşuna basılı tutularak tıklama yapıldığında birbirinden ayrı (ardışık olmayan) dosya veya klasörler tek tek seçilebilir.',
      'Shift tuşu ise ilk öğe ile son öğe arasındaki tüm dosyaları toplu seçer.',
    ],
  },
  {
    id: 'card-155',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da bir dosyayı masaüstüne veya başka bir klasöre "Kısayol" olarak eklemek ne demektir?',
    hint: '',
    explanation: [
      'Dosyanın kendisini çoğaltmadan sadece ona hızlı ulaşmamızı sağlayan küçük bir bağlantı simgesi oluşturmaktır.',
      'Kısayol silinse bile asıl dosya kendi klasöründe durmaya devam eder.',
    ],
  },
  {
    id: 'card-156',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da yazıcı veya tarayıcı eklemek için Ayarlar menüsünde hangi bölüme girilir?',
    hint: '',
    explanation: [
      'Ayarlar > Cihazlar > Yazıcılar ve tarayıcılar bölümüne girilerek "Yazıcı veya tarayıcı ekle" butonuna basılır.',
    ],
  },
  {
    id: 'card-157',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da kablosuz kulaklık veya hoparlörü bilgisayara bağlamak için hangi kablosuz bağlantı ayarı açılır?',
    hint: '',
    explanation: [
      'Ayarlar > Cihazlar > Bluetooth ve diğer cihazlar bölümünden (veya İşlem Merkezi’nden) Bluetooth açılıp cihaz eşleştirilir.',
    ],
  },
  {
    id: 'card-158',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da bilgisayarın kullanıcı adını, şifresini veya oturum fotoğrafını nereden değiştirebiliriz?',
    hint: '',
    explanation: [
      'Ayarlar > Hesaplar bölümünden şifre, PIN, oturum fotoğrafı ve kullanıcı hesabı ayarları yönetilir.',
    ],
  },
  {
    id: 'card-159',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da varsayılan internet tarayıcısını (örneğin Edge yerine Chrome) değiştirmek için hangi menüye girilir?',
    hint: '',
    explanation: [
      'Ayarlar > Uygulamalar > Varsayılan uygulamalar bölümüne girilip "Web tarayıcısı" seçeneği değiştirilir.',
    ],
  },
  {
    id: 'card-160',
    category: 'windows_10',
    cardType: 'question',
    term: 'Windows 10’da bilgisayarda boş yer açmak için gereksiz geçici dosyaları temizleyen aracın veya ayarın adı nedir?',
    hint: '',
    explanation: [
      'Disk Temizleme aracı veya Ayarlar > Sistem > Depolama (Akıllı Depolama) bölümü kullanılır.',
      'Bu araç Geri Dönüşüm Kutusu ve geçici sistem dosyalarını temizleyerek diskte boş alan açar.',
    ],
  },
];
