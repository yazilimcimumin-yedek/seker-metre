// Gıda veritabanı - TÜBİTAK Projesi için bilimsel kaynaklara dayanan veriler

export const foodDatabase = [
  // MEYVELER
  {
    id: 'elma',
    kategori: 'meyve',
    isim: 'Elma',
    seker_orani: '15g',
    porsiyon: '1 orta boy (150g)',
    glisemik_indeks: 36,
    glisemik_seviye: 'Düşük',
    durum: 'uygun',
    durum_text: 'Şeker Hastaları İçin Uygundur',
    aciklama: 'Elma, lif (pektin) açısından zengin olduğu için kan şekerini hızla yükseltmez. Şeker hastaları günde 1 adet orta boy elmayı, yanında bir miktar yoğurt veya 2-3 adet cevizle (kana karışma hızını daha da yavaşlatmak için) güvenle tüketebilir.',
    oneriler: [
      'Günde 1 orta boy elma tüketilebilir',
      'Yanında 2-3 ceviz ile tüketmek daha iyidir',
      'Kabuğuyla birlikte yenmesi önerilir (daha fazla lif)'
    ],
    renk: '#4CAF50'
  },
  {
    id: 'cilek',
    kategori: 'meyve',
    isim: 'Çilek',
    seker_orani: '4.9g',
    porsiyon: '1 porsiyon (100g / 7-8 adet)',
    glisemik_indeks: 41,
    glisemik_seviye: 'Düşük',
    durum: 'cok_uygun',
    durum_text: 'Yüksek Derecede Uygundur',
    aciklama: 'Şeker oranı en düşük ve antioksidan oranı en yüksek meyvelerdendir. Diyabet hastaları için mükemmel bir ara öğündür. Bir porsiyonu kan şekerinde ani dalgalanmalara yol açmaz.',
    oneriler: [
      'Günde 1-2 porsiyon güvenle tüketilebilir',
      'Ara öğün olarak idealdir',
      'Yoğurt ile birlikte çok sağlıklı bir tatlı alternatifidir'
    ],
    renk: '#E91E63'
  },
  {
    id: 'muz',
    kategori: 'meyve',
    isim: 'Muz',
    seker_orani: '14g',
    porsiyon: '1 orta boy (120g)',
    glisemik_indeks: 51,
    glisemik_seviye: 'Orta',
    durum: 'sinirli',
    durum_text: 'Sınırlı/Kontrollü Tüketilmeli',
    aciklama: 'Muz olgunlaştıkça içindeki nişasta şekere dönüşür ve glisemik indeksi yükselir. Şeker hastalarının tam olgunlaşmamış (hafif yeşil uçlu) küçük boy muzları tercih etmesi ve günde yarım veya en fazla 1 adet tüketmesi önerilir.',
    oneriler: [
      'Günde en fazla yarım veya 1 küçük boy muz',
      'Hafif yeşil uçlu, tam olgunlaşmamış olanlar tercih edilmeli',
      'Sabah kahvaltısında, öğle öncesi tüketilmeli'
    ],
    renk: '#FFC107'
  },
  {
    id: 'portakal',
    kategori: 'meyve',
    isim: 'Portakal',
    seker_orani: '12g',
    porsiyon: '1 orta boy (150g)',
    glisemik_indeks: 43,
    glisemik_seviye: 'Düşük',
    durum: 'uygun',
    durum_text: 'Kontrollü Şekilde Uygundur',
    aciklama: 'Portakal C vitamini açısından zengindir ve lif içeriği sayesinde kan şekerini yavaş yükseltir. Ancak meyvenin kendisi tüketilmelidir, suyu değil.',
    oneriler: [
      'Günde 1 orta boy portakal tüketilebilir',
      'Meyvenin kendisini yiyin, suyunu değil',
      'Öğünler arasında ara öğün olarak idealdir'
    ],
    renk: '#FF9800'
  },
  {
    id: 'kiraz',
    kategori: 'meyve',
    isim: 'Kiraz',
    seker_orani: '8.5g',
    porsiyon: '1 porsiyon (100g / 12-15 adet)',
    glisemik_indeks: 22,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Yüksek Derecede Uygundur',
    aciklama: 'Glisemik indeksi en düşük meyvelerden biridir. İçerdiği antosiyaninler insülin duyarlılığını desteklemeye yardımcı olur.',
    oneriler: [
      'Günde 1 porsiyon (12-15 adet) güvenle tüketilebilir',
      'Ana öğünlerden 2 saat sonra ara öğün olarak idealdir',
      'Yanında birkaç adet badem ile kan şekeri dengesi daha da korunur'
    ],
    renk: '#C2185B'
  },
  {
    id: 'karpuz',
    kategori: 'meyve',
    isim: 'Karpuz',
    seker_orani: '9g',
    porsiyon: '1 ince dilim (150g)',
    glisemik_indeks: 76,
    glisemik_seviye: 'Yüksek',
    durum: 'sinirli',
    durum_text: 'Çok Sınırlı Tüketilmeli',
    aciklama: 'Karpuzun glisemik indeksi yüksektir ve kan şekerini hızlı yükseltebilir. Ancak su oranı yüksek olduğu için çok küçük porsiyonlarda, mutlaka protein (beyaz peynir gibi) eşliğinde tüketilmelidir.',
    oneriler: [
      'Tek başına değil, mutlaka beyaz peynir ile tüketin',
      'Günde 1 ince dilimi geçmeyin',
      'Aç karnına tüketmekten kaçının'
    ],
    renk: '#F44336'
  },

  // SEBZELER
  {
    id: 'brokoli',
    kategori: 'sebze',
    isim: 'Brokoli',
    seker_orani: '1.7g',
    porsiyon: '100g (çiğ/haşlanmış)',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Neredeyse hiç şeker içermez. İçindeki "sulforafan" bileşiği sayesinde damar sağlığını korur ve diyabetin yarattığı hasarları azaltmaya yardımcı olur. Sınır olmadan tüketilebilir.',
    oneriler: [
      'Sınırsız miktarda tüketilebilir',
      'Haşlama veya buharda pişirme önerilir',
      'Her öğünde bulundurulması idealdir'
    ],
    renk: '#4CAF50'
  },
  {
    id: 'havuc',
    kategori: 'sebze',
    isim: 'Havuç',
    seker_orani: '4.7g',
    porsiyon: '100g (çiğ)',
    glisemik_indeks: 39,
    glisemik_seviye: 'Düşük (Çiğ)',
    durum: 'sinirli',
    durum_text: 'Kontrollü Tüketilmeli (Özellikle Pişmişse)',
    aciklama: 'Çiğ havuç lifli yapısıyla şeker hastaları için güvenlidir. Ancak havuç pişirildiğinde hücre duvarları yıkılır ve glisemik indeksi hızla yükselir (GI: 85 civarı). Bu yüzden şeker hastaları havucu çiğ tüketmeli, yemeklerin içinde pişen havucu ise az miktarda yemelidir.',
    oneriler: [
      'Çiğ olarak salatalarda tüketilebilir',
      'Pişmiş havuç az miktarda yenmeli',
      'Haşlama veya kızartma yerine çiğ tercih edilmeli'
    ],
    renk: '#FF5722'
  },
  {
    id: 'ispanak',
    kategori: 'sebze',
    isim: 'Ispanak',
    seker_orani: '0.4g',
    porsiyon: '100g',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Demir ve magnezyum açısından zengindir. Kan şekerini düzenlemeye yardımcı olur ve insülin direncini azaltabilir.',
    oneriler: [
      'Sınırsız miktarda tüketilebilir',
      'Yemeklerde ve salatalarda bolca kullanılabilir',
      'Demir emilimini artırmak için C vitamini kaynakları ile tüketin'
    ],
    renk: '#4CAF50'
  },
  {
    id: 'salatalik',
    kategori: 'sebze',
    isim: 'Salatalık',
    seker_orani: '1.7g',
    porsiyon: '1 orta boy (120g)',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Yüksek su ve lif içeriği sayesinde kan şekerini etkilemez. Öğünlerde tokluk hissini artırır ve hidrasyona destek olur.',
    oneriler: [
      'Her öğünde sınırsızca tüketilebilir',
      'Ara öğünlerde yoğurt ile cacık olarak idealdir',
      'Kabuğuyla tüketmek lif alımını artırır'
    ],
    renk: '#4CAF50'
  },
  {
    id: 'domates',
    kategori: 'sebze',
    isim: 'Domates',
    seker_orani: '2.6g',
    porsiyon: '1 orta boy (120g)',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Likopen antioksidanı açısından çok zengindir ve kalp-damar sağlığını destekler. Düşük karbonhidrat ve düşük glisemik indeks yapısıyla diyabet dostudur.',
    oneriler: [
      'Kahvaltı ve salatalarda güvenle tüketilebilir',
      'Domates suyu yerine taze domates tercih edilmeli',
      'Zeytinyağı ile birlikte likopen emilimi artar'
    ],
    renk: '#E53935'
  },

  // İÇECEKLER
  {
    id: 'ayran',
    kategori: 'icecek',
    isim: 'Ayran',
    seker_orani: '2.5-3g',
    porsiyon: '1 su bardağı (200ml)',
    glisemik_indeks: 15,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'İlave şeker içermez (sadece sütün doğal laktoz şekeri). Protein ve yağ içeriği sayesinde kan şekerini dengeler. Yemeklerin yanında şekerli veya asitli içecekler yerine diyabetliler için en sağlıklı alternatiftir.',
    oneriler: [
      'Yemeklerin yanında güvenle içilebilir',
      'Ev yapımı, tuzsuz ayran tercih edilmeli',
      'Günde 2-3 bardak tüketilebilir'
    ],
    renk: '#FFFFFF'
  },
  {
    id: 'portakal_suyu',
    kategori: 'icecek',
    isim: 'Portakal Suyu (Taze Sıkılmış)',
    seker_orani: '20-24g',
    porsiyon: '1 bardak (200ml)',
    glisemik_indeks: 65,
    glisemik_seviye: 'Yüksek',
    durum: 'uygun_degil',
    durum_text: 'Uygun Değildir',
    aciklama: 'Meyvenin kendisini yemek lifli olduğu için sağlıklıdır ancak suyu sıkıldığında tüm lifler gider ve geriye saf meyve şekeri (fruktoz) kalır. Kan şekerini anında fırlatır. Şeker hastaları ani şeker düşmesi (hipoglisemi) yaşamadığı sürece uzak durmalıdır.',
    oneriler: [
      'Meyve suyundan kaçınılmalı',
      'Meyvenin kendisi tüketilmeli',
      'Sadece hipoglisemi durumunda acil müdahale için içilebilir'
    ],
    renk: '#FF5722'
  },
  {
    id: 'su',
    kategori: 'icecek',
    isim: 'Su',
    seker_orani: '0g',
    porsiyon: 'Sınırsız',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'En İdeal İçecek',
    aciklama: 'Su, şeker hastalarının en güvenli ve en gerekli içeceğidir. Böbreklerin şekeri atmasına yardımcı olur ve vücudu hidrasyonda tutar.',
    oneriler: [
      'Günde en az 2-2.5 litre su içilmeli',
      'Öğünler arasında bol su tüketimi önemlidir',
      'Şekerli içecekler yerine her zaman su tercih edilmeli'
    ],
    renk: '#2196F3'
  },
  {
    id: 'turk_kahvesi',
    kategori: 'icecek',
    isim: 'Şekersiz Türk Kahvesi',
    seker_orani: '0g',
    porsiyon: '1 fincan (70ml)',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'Şekersiz Olarak Uygundur',
    aciklama: 'Sade (şekersiz) Türk kahvesi şeker ve karbonhidrat içermez. Antioksidan bakımından zengindir ve metabolizmayı destekler.',
    oneriler: [
      'Kesinlikle şekersiz (sade) hazırlanmalı',
      'Günde 1-2 fincan tüketilebilir',
      'Yanında şekerli lokum/çikolata yerine 1-2 adet badem tercih edin'
    ],
    renk: '#795548'
  },
  {
    id: 'yesil_cay',
    kategori: 'icecek',
    isim: 'Şekersiz Yeşil Çay',
    seker_orani: '0g',
    porsiyon: '1 kupa (200ml)',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Kateşin antioksidanları sayesinde insülin duyarlılığını destekler. Sıfır şeker ve sıfır kalori içerir.',
    oneriler: [
      'Şekersiz olarak günde 2-3 fincan içilebilir',
      'Limon dilimi ile lezzetlendirilebilir',
      'Demir emilimini azaltmamak için yemekten 1 saat sonra için'
    ],
    renk: '#4CAF50'
  },
  {
    id: 'gazli_icecek',
    kategori: 'icecek',
    isim: 'Şekerli Gazlı İçecek (Kola)',
    seker_orani: '35g',
    porsiyon: '1 kutu (330ml)',
    glisemik_indeks: 63,
    glisemik_seviye: 'Orta-Yüksek',
    durum: 'uygun_degil',
    durum_text: 'Kesinlikle Kaçınılmalıdır',
    aciklama: 'Bir kutuda yaklaşık 8-9 küp şekere eşdeğer sıvı şeker bulunur. Lif içermediği için kan şekerini dakikalar içinde tehlikeli seviyelere çıkarır.',
    oneriler: [
      'Şeker hastaları kesinlikle tüketmemelidir',
      'Alternatif olarak sade maden suyu veya ayran tercih edin',
      'Yapay tatlandırıcılı versiyonlar da sık tüketilmemelidir'
    ],
    renk: '#F44336'
  },

  // YEMEKLER
  {
    id: 'pirinc_pilavi',
    kategori: 'yemek',
    isim: 'Pirinç Pilavı (Beyaz Pirinç)',
    seker_orani: '0.1g',
    porsiyon: '1 porsiyon (100g / 4-5 kaşık)',
    glisemik_indeks: 73,
    glisemik_seviye: 'Çok Yüksek',
    durum: 'uygun_degil',
    durum_text: 'Uygun Değildir / Çok Nadir Tüketilmeli',
    aciklama: 'Beyaz pirinç glisemik indeksi en yüksek gıdalardan biridir. Vücuda girdiğinde tıpkı toz şeker yemiş gibi kan şekerini hızla yükseltir. Şeker hastalarının pirinç yerine Bulgur Pilavı veya Karabuğday (Greçka) tercih etmesi gerekir.',
    oneriler: [
      'Mümkünse hiç tüketilmemeli',
      'Bulgur pilavı ile değiştirilmeli',
      'Eğer yenecekse çok küçük porsiyon ve bol sebze ile'
    ],
    renk: '#F44336'
  },
  {
    id: 'mercimek_yemegi',
    kategori: 'yemek',
    isim: 'Yeşil Mercimek Yemeği',
    seker_orani: '1-2g',
    porsiyon: '1 porsiyon (150g)',
    glisemik_indeks: 25,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Bitkisel protein ve inanılmaz yüksek lif içerir. Karbonhidrat içermesine rağmen kan şekerini hiç yükseltmez, aksine uzun süre tok tutarak şekerin dengede kalmasını sağlar. Diyabet hastalarının ana öğünleri için idealdir.',
    oneriler: [
      'Haftada 3-4 kez güvenle tüketilebilir',
      'Ana öğünlerde tercih edilmeli',
      'Yanında salata ile birlikte mükemmel bir öğündür'
    ],
    renk: '#4CAF50'
  },
  {
    id: 'bulgur_pilavi',
    kategori: 'yemek',
    isim: 'Bulgur Pilavı',
    seker_orani: '0.8g',
    porsiyon: '1 porsiyon (100g)',
    glisemik_indeks: 48,
    glisemik_seviye: 'Düşük',
    durum: 'uygun',
    durum_text: 'Beyaz Pirince Göre Çok Daha Uygundur',
    aciklama: 'Bulgur, tam tahıl olduğu için lif oranı yüksektir ve beyaz pirince göre çok daha yavaş sindirilerek kan şekerini yavaş yükseltir. Şeker hastaları için pirinç yerine en iyi alternatiftir.',
    oneriler: [
      'Beyaz pirinç yerine her zaman bulgur tercih edilmeli',
      'Günde 1 porsiyon güvenle tüketilebilir',
      'Sebzeli bulgur pilavı idealdir'
    ],
    renk: '#8BC34A'
  },
  {
    id: 'tavuk_gogsu',
    kategori: 'yemek',
    isim: 'Izgara Tavuk Göğsü',
    seker_orani: '0g',
    porsiyon: '150g',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'Protein Kaynağı - Mükemmel',
    aciklama: 'Yağsız protein kaynağıdır. Şeker içermez ve tokluk hissi verir. Kan şekerini yükseltmez. Şeker hastaları için ideal bir ana yemek protein kaynağıdır.',
    oneriler: [
      'Haftada 4-5 kez güvenle tüketilebilir',
      'Izgara, fırın veya haşlama şeklinde pişirilmeli',
      'Kızartma ve soslu yemeklerden kaçınılmalı'
    ],
    renk: '#FFF9C4'
  },
  {
    id: 'tam_bugday_ekmegi',
    kategori: 'yemek',
    isim: 'Tam Buğday Ekmeği',
    seker_orani: '1.5g',
    porsiyon: '1 ince dilim (25g)',
    glisemik_indeks: 51,
    glisemik_seviye: 'Düşük',
    durum: 'uygun',
    durum_text: 'Beyaz Ekmeğe Göre Uygundur',
    aciklama: 'Beyaz ekmeğe göre çok daha fazla lif içerir ve kan şekerini daha yavaş yükseltir. Porsiyon kontrolü ile ana öğünlerde tüketilebilir.',
    oneriler: [
      'Öğünde 1-2 ince dilimi geçmeyin',
      'Beyaz ekmek yerine tam buğday veya çavdar tercih edin',
      'Protein ve sebze ile birlikte tüketmek glisemik yanıtı düşürür'
    ],
    renk: '#8BC34A'
  },
  {
    id: 'izgara_somon',
    kategori: 'yemek',
    isim: 'Izgara Somon / Balık',
    seker_orani: '0g',
    porsiyon: '1 porsiyon (150g)',
    glisemik_indeks: 0,
    glisemik_seviye: 'Yok',
    durum: 'cok_uygun',
    durum_text: 'Mükemmel Şekilde Uygundur',
    aciklama: 'Omega-3 yağ asitleri ve kaliteli protein içerir. Şeker ve karbonhidrat içermez, kan şekerini yükseltmez ve kalp-damar sağlığını korur.',
    oneriler: [
      'Haftada en az 2 kez tüketilmesi önerilir',
      'Kızartma yerine fırın veya ızgara tercih edilmeli',
      'Yanında bol yeşillik salata ile servis edilmeli'
    ],
    renk: '#4CAF50'
  },
  {
    id: 'kuru_fasulye',
    kategori: 'yemek',
    isim: 'Kuru Fasulye Yemeği',
    seker_orani: '1.5g',
    porsiyon: '1 kase (150g)',
    glisemik_indeks: 29,
    glisemik_seviye: 'Çok Düşük',
    durum: 'cok_uygun',
    durum_text: 'Yüksek Lifli - Çok Uygundur',
    aciklama: 'Çözünür lif ve bitkisel protein açısından çok zengindir. Kan şekerini yavaş yükseltir ve uzun süre tokluk sağlar.',
    oneriler: [
      'Yanında beyaz pirinç yerine bulgur pilavı veya salata tercih edin',
      'Haftada 2-3 kez ana öğün olarak tüketilebilir',
      'Az yağlı ve salçasız/az salçalı pişirilmesi önerilir'
    ],
    renk: '#4CAF50'
  }
];

// Kategoriye göre filtreleme fonksiyonu
export const getByCategory = (kategori) => {
  return foodDatabase.filter(item => item.kategori === kategori);
};

// ID'ye göre tekil veri alma
export const getById = (id) => {
  return foodDatabase.find(item => item.id === id);
};

// Kategorilerin listesi
export const categories = [
  { id: 'meyve', name: 'Meyveler', icon: '🍎', color: '#E8F5E9' },
  { id: 'sebze', name: 'Sebzeler', icon: '🥦', color: '#E3F2FD' },
  { id: 'icecek', name: 'İçecekler', icon: '☕', color: '#FFF3E0' },
  { id: 'yemek', name: 'Yemekler', icon: '🍲', color: '#F3E5F5' },
  { id: 'tracking', name: 'Şeker Takibi', icon: '📊', color: '#FFE0F0', route: 'sugar-tracking' }
];
