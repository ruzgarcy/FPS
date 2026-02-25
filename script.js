const movies = [
    // --- A ---
    { id: 1, title: "Aşk 101", year: 2020, genre: "Gençlik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "90'larda hayata tutunmaya çalışan asi gençler.", rating: 7.5, duration: "2 Sezon" },
    { id: 2, title: "Atiye", year: 2019, genre: "Gizem", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/mYLOqiStv498OOnLq38GWm9I9IR.jpg", description: "Göbeklitepe ile bağı olan gizemli bir ressamın yolculuğu.", rating: 7.2, duration: "3 Sezon" },
    { id: 3, title: "Alice in Borderland", year: 2020, genre: "Aksiyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Paralel bir Tokyo'da hayatta kalma oyunları.", rating: 7.7, duration: "2 Sezon" },
    { id: 4, title: "All of Us Are Dead", year: 2022, genre: "Korku", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Lisede zombi salgını.", rating: 7.5, duration: "1 Sezon" },
    { id: 5, title: "Anne with an E", year: 2017, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Küçük bir kızın hayata bakış açısı.", rating: 8.7, duration: "3 Sezon" },
    { id: 6, title: "After Life", year: 2019, genre: "Komedi", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eşini kaybeden bir adamın hayata tutunma çabası.", rating: 8.4, duration: "3 Sezon" },
    { id: 7, title: "Atypical", year: 2017, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Otizmli bir gencin aşk ve bağımsızlık arayışı.", rating: 8.3, duration: "4 Sezon" },
    { id: 8, title: "Army of the Dead", year: 2021, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zombi istilası altındaki Las Vegas'ta soygun.", rating: 5.8, duration: "2s 28d" },
    { id: 9, title: "Ah Belinda", year: 2023, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kendi hayatından bambaşka bir hayata uyanan oyuncu.", rating: 5.5, duration: "1s 37d" },

    // --- B ---
    { id: 10, title: "Breaking Bad", year: 2008, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Efsanevi kimya öğretmeninin dönüşümü.", rating: 9.5, duration: "5 Sezon" },
    { id: 11, title: "Better Call Saul", year: 2015, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Jimmy McGill'in Saul Goodman olma süreci.", rating: 9.0, duration: "6 Sezon" },
    { id: 12, title: "Black Mirror", year: 2011, genre: "Bilim Kurgu", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Teknolojik distopya hikayeleri.", rating: 8.8, duration: "6 Sezon" },
    { id: 13, title: "Bir Başkadır", year: 2020, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İstanbul'un farklı yüzleri.", rating: 8.5, duration: "8 Bölüm" },
    { id: 14, title: "Brooklyn Nine-Nine", year: 2013, genre: "Komedi", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eğlenceli polis komedisi.", rating: 8.4, duration: "8 Sezon" },
    { id: 15, title: "Bodyguard", year: 2018, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir savaş gazisinin koruma görevi.", rating: 8.1, duration: "6 Bölüm" },
    { id: 16, title: "Kafes (Bird Box)", year: 2018, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gözlerin kapalı hayatta kalma savaşı.", rating: 6.6, duration: "2s 4d" },

    // --- C ---
    { id: 17, title: "Cobra Kai", year: 2018, genre: "Aksiyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eski rakiplerin karate okulu rekabeti.", rating: 8.5, duration: "6 Sezon" },
    { id: 18, title: "Castlevania", year: 2017, genre: "Animasyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dracula'ya karşı savaş.", rating: 8.3, duration: "4 Sezon" },
    { id: 19, title: "Cici", year: 2022, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Geçmişin izlerini süren bir aile.", rating: 7.0, duration: "2s 30d" },

    // --- D ---
    { id: 20, title: "Dark", year: 2017, genre: "Bilim Kurgu", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zaman ve mekanın ötesinde bir gizem.", rating: 8.7, duration: "3 Sezon" },
    { id: 21, title: "Dahmer", year: 2022, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Ünlü seri katilin dehşet dolu yaşamı.", rating: 7.9, duration: "10 Bölüm" },
    { id: 22, title: "Daredevil", year: 2015, genre: "Aksiyon", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kör ama adil bir kahraman.", rating: 8.6, duration: "3 Sezon" },
    { id: 23, title: "Düğün Dernek", year: 2013, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sivas'ta bir düğün telaşı.", rating: 7.1, duration: "1s 46d" },

    // --- E ---
    { id: 24, title: "Elite", year: 2018, genre: "Gençlik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sınıf farkı ve cinayet.", rating: 7.2, duration: "8 Sezon" },
    { id: 25, title: "Emily in Paris", year: 2020, genre: "Komedi", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Paris'te moda ve aşk.", rating: 6.9, duration: "4 Sezon" },
    { id: 26, title: "Extraction", year: 2020, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Tehlikeli bir kurtarma operasyonu.", rating: 6.7, duration: "1s 56d" },
    { id: 27, title: "Ezel", year: 2009, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Unutulmaz bir intikam hikayesi.", rating: 8.7, duration: "2 Sezon" },

    // --- F ---
    { id: 28, title: "Friends", year: 1994, genre: "Komedi", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "New York'ta altı arkadaşın hayatı.", rating: 8.9, duration: "10 Sezon" },
    { id: 29, title: "Fatma", year: 2021, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Görünmez bir kadının intikamı.", rating: 7.4, duration: "6 Bölüm" },

    // --- G ---
    { id: 30, title: "Griselda", year: 2024, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kokain kraliçesinin yükselişi.", rating: 7.2, duration: "6 Bölüm" },
    { id: 31, title: "Gibi", year: 2021, genre: "Komedi", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gündelik olayların absürt mizahı.", rating: 8.9, duration: "5 Sezon" },
    { id: 32, title: "Gezegenimiz", year: 2019, genre: "Belgesel", platform: "Netflix", type: "Belgesel", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Doğanın muhteşem dengesi.", rating: 9.3, duration: "8 Bölüm" },

    // --- H ---
    { id: 4001, title: "Harry Potter ve Felsefe Taşı", year: 2001, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Harry Potter'ın Hogwarts'taki ilk yılı ve Felsefe Taşı'nın sırrı.", rating: 7.6, duration: "2s 32d" },
    { id: 4002, title: "Harry Potter ve Sırlar Odası", year: 2002, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hogwarts'ta açılan gizemli Sırlar Odası ve tehlikeler.", rating: 7.4, duration: "2s 41d" },
    { id: 4003, title: "Harry Potter ve Azkaban Tutsağı", year: 2004, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Firari mahkum Sirius Black ve Harry'nin geçmişindeki sırlar.", rating: 7.9, duration: "2s 22d" },
    { id: 4004, title: "Harry Potter ve Ateş Kadehi", year: 2005, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Üç Büyücü Turnuvası ve Voldemort'un geri dönüşü.", rating: 7.7, duration: "2s 37d" },
    { id: 4005, title: "Harry Potter ve Zümrüdüanka Yoldaşlığı", year: 2007, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bakanlığın Hogwarts üzerindeki baskısı ve Zümrüdüanka Yoldaşlığı.", rating: 7.5, duration: "2s 18d" },
    { id: 4006, title: "Harry Potter ve Melez Prens", year: 2009, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dumbledore ile Voldemort'un geçmişine yolculuk ve Melez Prens.", rating: 7.6, duration: "2s 33d" },
    { id: 4007, title: "Harry Potter ve Ölüm Yadigarları: Bölüm 1", year: 2010, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hortkulukların peşinde tehlikeli bir yolculuk.", rating: 7.7, duration: "2s 26d" },
    { id: 4008, title: "Harry Potter ve Ölüm Yadigarları: Bölüm 2", year: 2011, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hogwarts savaşı ve büyük final.", rating: 8.1, duration: "2s 10d" },
    { id: 33, title: "Hakan: Muhafız", year: 2018, genre: "Aksiyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İstanbul'un koruyucusu.", rating: 6.5, duration: "4 Sezon" },
    { id: 34, title: "Şahsiyet", year: 2018, genre: "Suç", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Adalet arayan bir emekli memur.", rating: 9.0, duration: "2 Sezon" },
    // --- I ---
    { id: 35, title: "Into the Night", year: 2020, genre: "Aksiyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Güneşten kaçan bir uçak yolculuğu.", rating: 7.1, duration: "2 Sezon" },
    { id: 36, title: "Inventing Anna", year: 2022, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "New York sosyetesini dolandıran Anna Delvey.", rating: 6.8, duration: "9 Bölüm" },
    { id: 37, title: "Itaewon Class", year: 2020, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Seul'de intikam ve başarı hikayesi.", rating: 8.2, duration: "16 Bölüm" },

    // --- J ---
    { id: 38, title: "Jessica Jones", year: 2015, genre: "Aksiyon", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Karanlık bir geçmişe sahip özel dedektif.", rating: 7.9, duration: "3 Sezon" },
    { id: 39, title: "Jigsaw", year: 2017, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Testere efsanesinin geri dönüşü.", rating: 5.8, duration: "1s 32d" },

    // --- K ---
    { id: 40, title: "Kulüp", year: 2021, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "1950'ler İstanbul'unda bir anne-kız hikayesi.", rating: 7.8, duration: "2 Sezon" },
    { id: 41, title: "Kuş Uçuşu", year: 2022, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hırslı bir gencin medya dünyasındaki yükselişi.", rating: 6.3, duration: "3 Sezon" },
    { id: 42, title: "Kübra", year: 2024, genre: "Gizem", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gelen mesajlarla hayatı değişen bir adam.", rating: 6.2, duration: "2 Sezon" },
    { id: 43, title: "Kingdom", year: 2019, genre: "Korku", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Joseon döneminde zombi salgını.", rating: 8.3, duration: "2 Sezon" },

    // --- L ---
    { id: 44, title: "La Casa de Papel", year: 2017, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/reEMJA1uzpG6S1796vUeXMTXSET.jpg", description: "İspanya Kraliyet Darphanesi soygunu.", rating: 8.2, duration: "5 Kısım" },
    { id: 45, title: "Lupin", year: 2021, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kibar hırsız Assane Diop.", rating: 7.5, duration: "3 Kısım" },
    { id: 46, title: "Lucifer", year: 2016, genre: "Fantastik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Şeytan tatil için Los Angeles'ta.", rating: 8.1, duration: "6 Sezon" },
    { id: 47, title: "Leyla ile Mecnun", year: 2011, genre: "Komedi", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Efsanevi aşkın absürt hikayesi.", rating: 9.1, duration: "7 Sezon" },

    // --- M ---
    { id: 48, title: "Mindhunter", year: 2017, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Seri katilleri anlama çabası.", rating: 8.6, duration: "2 Sezon" },
    { id: 49, title: "Merve Kült", year: 2023, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Merve'nin moda ve iş dünyasındaki komik halleri.", rating: 5.4, duration: "1s 39d" },
    { id: 50, title: "Midnight Mass", year: 2021, genre: "Korku", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Issız bir adada dini mucizeler ve dehşet.", rating: 7.7, duration: "7 Bölüm" },

    // --- N ---
    { id: 51, title: "Narcos", year: 2015, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kolombiya uyuşturucu kartelleri.", rating: 8.8, duration: "3 Sezon" },
    { id: 52, title: "Night Agent", year: 2023, genre: "Aksiyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Beyaz Saray'da bir komplo gizemi.", rating: 7.5, duration: "1 Sezon" },

    // --- O ---
    { id: 53, title: "Ozark", year: 2017, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kara para aklayan bir aile.", rating: 8.5, duration: "4 Sezon" },
    { id: 54, title: "One Piece", year: 2023, genre: "Aksiyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hasır Şapkalı Luffy'nin deniz maceraları.", rating: 8.2, duration: "1 Sezon" },
    { id: 55, title: "Okja", year: 2017, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dev bir canlıyı kurtarma çabası.", rating: 7.3, duration: "2s 1d" },

    // --- P ---
    { id: 56, title: "Peaky Blinders", year: 2013, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Birmingham'ın yeraltı dünyası.", rating: 8.8, duration: "6 Sezon" },
    { id: 57, title: "Platform", year: 2019, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dikey hapishane ve açlık deneyi.", rating: 7.0, duration: "1s 34d" },
    { id: 58, title: "Pera Palas'ta Gece Yarısı", year: 2022, genre: "Tarih", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Tarihi otelde zaman yolculuğu.", rating: 7.0, duration: "1 Sezon" },
    // --- Q & R ---
    { id: 59, title: "Vezir Gambiti (The Queen's Gambit)", year: 2020, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/zU0B9Hgh79y9tMv9VkGjSTpU6S.jpg", description: "Dahi bir satranççının dramatik yükselişi.", rating: 8.6, duration: "7 Bölüm" },
    { id: 60, title: "Red Notice", year: 2021, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/wdE6S2jnqUvYUpUMpY9769t6A0z.jpg", description: "Dünyanın en çok aranan sanat hırsızı.", rating: 6.3, duration: "1s 58d" },
    { id: 61, title: "Roma", year: 2018, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "1970'ler Meksika'sında bir hizmetçinin hayatı.", rating: 7.7, duration: "2s 15d" },
    { id: 62, title: "Rebel Moon", year: 2023, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Galaktik bir savaşa hazırlık.", rating: 5.6, duration: "2s 14d" },
    { id: 63, title: "Ratched", year: 2020, genre: "Gerilim", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hemşire Ratched'ın karanlık hikayesi.", rating: 7.3, duration: "1 Sezon" },

    // --- S ---
    { id: 64, title: "Squid Game", year: 2021, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/d99XpA8u8VogY688Yp88rS74T0A.jpg", description: "Ölümcül oyunlarda hayatta kalma mücadelesi.", rating: 8.0, duration: "1 Sezon" },
    { id: 65, title: "Stranger Things", year: 2016, genre: "Bilim Kurgu", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/x2LSRm21uTExS0Uu3vthHeuXdfV.jpg", description: "Küçük bir çocuk kaybolur ve doğaüstü olaylar başlar.", rating: 8.7, duration: "4 Sezon" },
    { id: 66, title: "Sex Education", year: 2019, genre: "Komedi", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Liseli gençlerin büyüme hikayeleri.", rating: 8.3, duration: "4 Sezon" },
    { id: 67, title: "Sandman", year: 2022, genre: "Fantastik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Düşler Kralı'nın krallığını yeniden inşası.", rating: 7.7, duration: "1 Sezon" },
    { id: 68, title: "Sense8", year: 2015, genre: "Bilim Kurgu", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dünyanın farklı yerlerinde birbirine bağlı sekiz yabancı.", rating: 8.2, duration: "2 Sezon" },
    { id: 69, title: "Sıcak Kafa", year: 2022, genre: "Bilim Kurgu", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Konuşmayla bulaşan bir delilik salgını.", rating: 7.1, duration: "8 Bölüm" },
    { id: 70, title: "Şahmaran", year: 2023, genre: "Fantastik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kadim bir kehanet ve yasak bir aşk.", rating: 5.1, duration: "1 Sezon" },
    { id: 71, title: "Sen Yaşamaya Bak", year: 2022, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Geçmişin hayaletleriyle yüzleşen bir anne.", rating: 6.0, duration: "1s 44d" },

    // --- T ---
    { id: 72, title: "The Witcher", year: 2019, genre: "Fantastik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Canavar avcısı Geralt'ın kaderi.", rating: 8.1, duration: "3 Sezon" },
    { id: 73, title: "The Crown", year: 2016, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İngiliz monarşisinin perde arkası.", rating: 8.6, duration: "6 Sezon" },
    { id: 74, title: "Teşkilat", year: 2021, genre: "Aksiyon", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İstihbarat dünyasının gizli kahramanları.", rating: 7.2, duration: "4 Sezon" },
    { id: 75, title: "The Last Kingdom", year: 2015, genre: "Aksiyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Saxsonlar ve Vikingler arasındaki savaş.", rating: 8.5, duration: "5 Sezon" },
    { id: 76, title: "Top Boy", year: 2011, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Londra sokaklarındaki uyuşturucu savaşı.", rating: 8.4, duration: "5 Sezon" },
    { id: 77, title: "True Detective", year: 2014, genre: "Suç", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Karanlık ve karmaşık cinayet davaları.", rating: 8.9, duration: "4 Sezon" },

    // --- U & V ---
    { id: 78, title: "Unorthodox", year: 2020, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hasidik bir topluluktan kaçan bir kadının hikayesi.", rating: 8.0, duration: "4 Bölüm" },
    { id: 79, title: "Vikings", year: 2013, genre: "Tarih", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Viking dünyasının efsanevi kahramanları.", rating: 8.5, duration: "6 Sezon" },
    { id: 80, title: "Vincenzo", year: 2021, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İtalyan mafyasına avukatlık yapan bir Korelinin hikayesi.", rating: 8.4, duration: "20 Bölüm" },

    // --- W ---
    { id: 81, title: "Wednesday", year: 2022, genre: "Fantastik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/9PFonB9tjrSpg7qhBoA9fH9QK3Y.jpg", description: "Wednesday Addams'ın gizemli okul yılları.", rating: 8.1, duration: "1 Sezon" },

    // --- Y & Z ---
    { id: 82, title: "Yıldızlararası", year: 2014, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6vCU679yvC6aL.jpg", description: "İnsanlığın geleceği için uzayda bir yolculuk.", rating: 8.7, duration: "2s 49d" },
    { id: 83, title: "Zeytin Ağacı", year: 2022, genre: "Romantik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Üç arkadaşın Ayvalık serüveni.", rating: 6.4, duration: "2 Sezon" },
    { id: 84, title: "Zombi Ekspresi", year: 2016, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Trende hayatta kalma savaşı.", rating: 7.6, duration: "1s 58d" },

    // --- KLASİKLER VE BAŞYAPITLAR (Süreklilik) ---
    { id: 101, title: "Esaretin Bedeli", year: 1994, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Umut asla ölmez.", rating: 9.3, duration: "2s 22d" },
    { id: 102, title: "Baba (The Godfather)", year: 1972, genre: "Suç", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/3bhkrj0vU8f6pS88ysh99Unf6Yw.jpg", description: "Mafya dünyasının kapıları açılıyor.", rating: 9.2, duration: "2s 55d" },
    { id: 103, title: "Kara Şövalye", year: 2008, genre: "Aksiyon", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDp9EXSudu68GvthdRW.jpg", description: "Batman vs Joker.", rating: 9.0, duration: "2s 32d" },
    { id: 104, title: "12 Öfkeli Adam", year: 1957, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir jürinin vicdan muhasebesi.", rating: 9.0, duration: "1s 36d" },
    { id: 105, title: "Schindler'in Listesi", year: 1993, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Oskar Schindler'in hayat kurtaran mücadelesi.", rating: 9.0, duration: "3s 15d" },
    { id: 106, title: "Ucuz Roman (Pulp Fiction)", year: 1994, genre: "Suç", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Tarantino'nun unutulmaz başyapıtı.", rating: 8.9, duration: "2s 34d" },
    { id: 107, title: "Yüzüklerin Efendisi: Kralın Dönüşü", year: 2003, genre: "Fantastik", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Orta Dünya'nın kaderi belli oluyor.", rating: 9.0, duration: "3s 21d" },
    { id: 108, title: "İyi, Kötü ve Çirkin", year: 1966, genre: "Western", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Vahşi batıda bir hazine avı.", rating: 8.8, duration: "2s 58d" },
    { id: 109, title: "Dövüş Kulübü", year: 1999, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Tüketim toplumuna sert bir eleştiri.", rating: 8.8, duration: "2s 19d" },
    { id: 110, title: "Yüzüklerin Efendisi: Yüzük Kardeşliği", year: 2001, genre: "Fantastik", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/mYLOqiStv498OOnLq38GWm9I9IR.jpg", description: "Macera Shire'da başlıyor.", rating: 8.8, duration: "2s 58d" },
    { id: 111, title: "Forrest Gump", year: 1994, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Saf kalpli bir adamın tarihi yolculuğu.", rating: 8.8, duration: "2s 22d" },
    { id: 112, title: "Başlangıç (Inception)", year: 2010, genre: "Bilim Kurgu", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/edv5CZvRjS99ayvHGF96brzo4X0.jpg", description: "Zihin labirentlerinde bir hırsızlık.", rating: 8.8, duration: "2s 28d" },
    { id: 113, title: "Yüzüklerin Efendisi: İki Kule", year: 2002, genre: "Fantastik", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kardeşlik bozulur, savaş büyür.", rating: 8.8, duration: "2s 59d" },
    { id: 114, title: "Matrix", year: 1999, genre: "Bilim Kurgu", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dünya bir simülasyon mu?", rating: 8.7, duration: "2s 16d" },
    { id: 115, title: "Sıkı Dostlar (Goodfellas)", year: 1990, genre: "Suç", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Mafya hayatına içeriden bir bakış.", rating: 8.7, duration: "2s 25d" },
    { id: 116, title: "Guguk Kuşu", year: 1975, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Akıl hastanesinde bir isyan.", rating: 8.7, duration: "2s 13d" },
    { id: 117, title: "Yedi (Se7en)", year: 1995, genre: "Suç", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yedi ölümcül günahın izini süren dedektifler.", rating: 8.6, duration: "2s 7d" },
    { id: 118, title: "Yedi Samuray", year: 1954, genre: "Aksiyon", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Köyünü koruyan yedi savaşçı.", rating: 8.6, duration: "3s 27d" },
    { id: 119, title: "Leon: Sevginin Gücü", year: 1994, genre: "Suç", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Profesyonel bir tetikçi ve öksüz bir kız.", rating: 8.5, duration: "1s 50d" },
    { id: 120, title: "Kuzuların Sessizliği", year: 1991, genre: "Gerilim", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "FBI ajanı ve dahi psikopat.", rating: 8.6, duration: "1s 58d" },
    { id: 121, title: "Er Ryan'ı Kurtarmak", year: 1998, genre: "Savaş", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Normandiya çıkarmasında imkansız görev.", rating: 8.6, duration: "2s 49d" },
    { id: 122, title: "Yeşil Yol", year: 1999, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Mucizevi güçleri olan bir mahkum.", rating: 8.6, duration: "3s 9d" },
    { id: 123, title: "Piyanist", year: 2002, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Varşova gettosunda hayatta kalma savaşı.", rating: 8.5, duration: "2s 30d" },
    { id: 124, title: "Geleceğe Dönüş", year: 1985, genre: "Bilim Kurgu", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zaman yolculuğu hiç bu kadar eğlenceli olmamıştı.", rating: 8.5, duration: "1s 56d" },
    { id: 125, title: "Gladyatör", year: 2000, genre: "Aksiyon", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Roma'da intikam ateşi.", rating: 8.5, duration: "2s 35d" },
    { id: 126, title: "Aslan Kral", year: 1994, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gökkuşağının altındaki krallık.", rating: 8.5, duration: "1s 28d" },

    // --- NETFLIX DİZİLERİ (Ekstra) ---
    { id: 301, title: "Dark", year: 2017, genre: "Bilim Kurgu", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zamanın döngüsü ve sırlar.", rating: 8.7, duration: "3 Sezon" },
    { id: 302, title: "Narcos", year: 2015, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Pablo Escobar'ın yükselişi ve düşüşü.", rating: 8.8, duration: "3 Sezon" },
    { id: 303, title: "Mindhunter", year: 2017, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Seri katillerin zihnini anlamak.", rating: 8.6, duration: "2 Sezon" },
    { id: 304, title: "The Crown", year: 2016, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İngiliz monarşisinin modern tarihi.", rating: 8.6, duration: "6 Sezon" },
    { id: 305, title: "Bojack Horseman", year: 2014, genre: "Animasyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Varoluşsal sancılar çeken bir at-insan.", rating: 8.8, duration: "6 Sezon" },
    { id: 306, title: "Arcane", year: 2021, genre: "Animasyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "League of Legends evreninde bir drama.", rating: 9.0, duration: "1 Sezon" },
    { id: 307, title: "La Casa de Papel", year: 2017, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/reEMJA1uzpG6S1796vUeXMTXSET.jpg", description: "Darphane soygunu ve profesör.", rating: 8.2, duration: "5 Kısım" },
    { id: 308, title: "Breaking Bad", year: 2008, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kimya hocasından barona.", rating: 9.5, duration: "5 Sezon" },
    { id: 309, title: "Better Call Saul", year: 2015, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Saul Goodman'ın doğuş hikayesi.", rating: 9.0, duration: "6 Sezon" },
    { id: 310, title: "Peaky Blinders", year: 2013, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Birmingham'ın jiletli çetesi.", rating: 8.8, duration: "6 Sezon" },
    { id: 311, title: "Black Mirror", year: 2011, genre: "Bilim Kurgu", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/7Y9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Teknolojinin karanlık yüzü.", rating: 8.8, duration: "6 Sezon" },
    { id: 312, title: "Ozark", year: 2017, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kara para aklama macerası.", rating: 8.5, duration: "4 Sezon" },
    { id: 313, title: "The Queen's Gambit", year: 2020, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/zU0B9Hgh79y9tMv9VkGjSTpU6S.jpg", description: "Dahi bir satranç oyuncusunun dünyası.", rating: 8.6, duration: "7 Bölüm" },
    { id: 314, title: "Squid Game", year: 2021, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/d99XpA8u8VogY688Yp88rS74T0A.jpg", description: "Ölümcül oyunlarda hayatta kalma.", rating: 8.0, duration: "1 Sezon" },
    { id: 315, title: "Wednesday", year: 2022, genre: "Fantastik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/9PFonB9tjrSpg7qhBoA9fH9QK3Y.jpg", description: "Nevermore Akademisi'nde gizem.", rating: 8.1, duration: "1 Sezon" },
    { id: 316, title: "Cobra Kai", year: 2018, genre: "Aksiyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Karate Kid efsanesi geri dönüyor.", rating: 8.5, duration: "6 Sezon" },
    { id: 317, title: "Vikings", year: 2013, genre: "Tarih", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Ragnar'ın büyük fethi.", rating: 8.5, duration: "6 Sezon" },
    { id: 318, title: "You", year: 2018, genre: "Gerilim", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gizli takip ve aşkın sınırı.", rating: 7.7, duration: "4 Sezon" },
    { id: 319, title: "Elite", year: 2018, genre: "Gençlik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zengin çocukların karanlık okulu.", rating: 7.2, duration: "8 Sezon" },
    { id: 320, title: "Aşk 101", year: 2020, genre: "Gençlik", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "90'larda asi gençler.", rating: 7.5, duration: "2 Sezon" },

    // --- DISNEY+ VE MARVEL EVRENİ ---
    { id: 401, title: "Yenilmezler: Son Oyun", year: 2019, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/or06vS3ST0PgpzPaUv2PTZtQqYp.jpg", description: "Evrenin son savaşı.", rating: 8.4, duration: "3s 1d" },
    { id: 402, title: "The Mandalorian", year: 2019, genre: "Bilim Kurgu", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Baby Yoda ve ödül avcısı.", rating: 8.7, duration: "3 Sezon" },
    { id: 403, title: "Loki", year: 2021, genre: "Aksiyon", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Fesatlık tanrısının maceraları.", rating: 8.2, duration: "2 Sezon" },
    { id: 404, title: "WandaVision", year: 2021, genre: "Gizem", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sıra dışı bir banliyö hayatı.", rating: 7.9, duration: "9 Bölüm" },
    { id: 405, title: "Örümcek Adam: Örümcek Evreninde", year: 2018, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/8Vtpi9pR7mC1u6vU6SJEDhbh0Fs.jpg", description: "Çoklu evrenlerin kahramanları.", rating: 8.4, duration: "1s 57d" },
    { id: 406, title: "Şahsiyet", year: 2018, genre: "Suç", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Agah Beyoğlu'nun adaleti.", rating: 9.0, duration: "2 Sezon" },
    { id: 407, title: "Moon Knight", year: 2022, genre: "Aksiyon", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Mısır tanrılarının gücü.", rating: 7.3, duration: "1 Sezon" },
    { id: 408, title: "Hamilton", year: 2020, genre: "Müzikal", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Broadway devrimi.", rating: 8.3, duration: "2s 40d" },
    { id: 409, title: "Soul", year: 2020, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hayatın amacına dair bir yolculuk.", rating: 8.0, duration: "1s 40d" },
    { id: 410, title: "Moana", year: 2016, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Denizlerin ötesindeki macera.", rating: 7.6, duration: "1s 47d" },

    // --- PRIME VIDEO ÖZEL ---
    { id: 501, title: "The Boys", year: 2019, genre: "Aksiyon", platform: "Prime", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/77v96B96m7S904fS5vF9yqP2mF7.jpg", description: "Yozlaşmış süper kahramanlarla savaş.", rating: 8.7, duration: "4 Sezon" },
    { id: 502, title: "Güç Yüzükleri", year: 2022, genre: "Fantastik", platform: "Prime", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/mYLOqiStv498OOnLq38GWm9I9IR.jpg", description: "Orta Dünya'nın ikinci çağı.", rating: 7.0, duration: "2 Sezon" },
    { id: 503, title: "Fleabag", year: 2016, genre: "Komedi", platform: "Prime", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eğlenceli ve hüzünlü bir kadın hikayesi.", rating: 8.7, duration: "2 Sezon" },
    { id: 504, title: "Jack Reacher", year: 2022, genre: "Aksiyon", platform: "Prime", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Emekli askeri polisin adaleti.", rating: 8.1, duration: "2 Sezon" },
    { id: 505, title: "Invincible", year: 2021, genre: "Animasyon", platform: "Prime", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sert bir süper kahraman dramı.", rating: 8.7, duration: "2 Sezon" },
    { id: 506, title: "The Expanse", year: 2015, genre: "Bilim Kurgu", platform: "Prime", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Uzayda siyasi entrikalar.", rating: 8.5, duration: "6 Sezon" },
    { id: 507, title: "Büyük Tur (The Grand Tour)", year: 2016, genre: "Program", platform: "Prime", type: "Program", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Efsanevi üçlüden araba hikayeleri.", rating: 8.7, duration: "5 Sezon" },

    // --- TÜRK SİNEMASI VE DİZİLERİ (Diğer) ---
    { id: 601, title: "Gibi", year: 2021, genre: "Komedi", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sıradan hayatın absürtlüğü.", rating: 8.9, duration: "5 Sezon" },
    { id: 602, title: "Şahsiyet", year: 2018, genre: "Suç", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kusursuz cinayet yoktur.", rating: 9.0, duration: "2 Sezon" },
    { id: 603, title: "Behzat Ç.", year: 2010, genre: "Suç", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir Ankara polisiyesi hikayesi.", rating: 8.9, duration: "4 Sezon" },
    { id: 604, title: "Leyla ile Mecnun", year: 2011, genre: "Komedi", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kireçburnu çakasında bir efsane.", rating: 9.1, duration: "7 Sezon" },
    { id: 605, title: "Bir Başkadır", year: 2020, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Farklı hayatların kesişmesi.", rating: 8.5, duration: "8 Bölüm" },
    { id: 606, title: "Avrupa Yakası", year: 2004, genre: "Komedi", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Nişantaşı'nın en komik hali.", rating: 8.6, duration: "6 Sezon" },
    { id: 607, title: "7. Koğuştaki Mucize", year: 2019, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Memo'nun adalet mücadelesi.", rating: 8.2, duration: "2s 12d" },
    { id: 608, title: "G.O.R.A", year: 2004, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Arif'in uzay macerası.", rating: 8.0, duration: "2s 7d" },
    { id: 609, title: "Kış Uykusu", year: 2014, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Nuri Bilge Ceylan klasiği.", rating: 8.1, duration: "3s 16d" },
    { id: 610, title: "Ayla", year: 2017, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kore savaşında bir baba-kız hikayesi.", rating: 8.4, duration: "2s 5d" },

    // --- BELGESELLER VE PROGRAMLAR ---
    { id: 701, title: "Gezegenimiz (Our Planet)", year: 2019, genre: "Belgesel", platform: "Netflix", type: "Belgesel", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Doğanın muhteşem dengesi.", rating: 9.3, duration: "8 Bölüm" },
    { id: 702, title: "The Last Dance", year: 2020, genre: "Belgesel", platform: "Netflix", type: "Belgesel", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Michael Jordan'ın efsanevi sezonu.", rating: 9.1, duration: "10 Bölüm" },
    { id: 703, title: "Cosmos", year: 2014, genre: "Belgesel", platform: "Disney+", type: "Belgesel", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Evrenin sırlarına yolculuk.", rating: 9.3, duration: "13 Bölüm" },
    { id: 704, title: "Formula 1: Drive to Survive", year: 2019, genre: "Belgesel", platform: "Netflix", type: "Belgesel", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "F1 yarışlarının perde arkası.", rating: 8.6, duration: "6 Sezon" },
    { id: 705, title: "Sosyal Dilemma", year: 2020, genre: "Belgesel", platform: "Netflix", type: "Belgesel", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Teknolojinin bizi nasıl değiştirdiği.", rating: 7.6, duration: "1s 34d" },

    // --- GENEL KATALOG (A-E) ---
    { id: 1001, title: "Avatar", year: 2009, genre: "Bilim Kurgu", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/6EiRUJpL7vMNaWv3YQ5pQpMvcyv.jpg", description: "Pandora gezegeninde destansı bir macera ve Na'vi halkının mücadelesi.", rating: 7.9, duration: "2s 42d" },
    { id: 10012, title: "Avatar: Suyun Yolu", year: 2022, genre: "Bilim Kurgu", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/t6Sna4P9YfA8B88mAnO9nNUr9S.jpg", description: "Jake Sully ve Neytiri, ailelerini korumak için su altı dünyasında yeni bir savaşa girer.", rating: 7.6, duration: "3s 12d" },
    { id: 10013, title: "Avatar: Son Hava Bükücü - 1. Kitap (Su)", year: 2005, genre: "Animasyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/989mshYFm6vO2y9m89M7S9M6vO2.jpg", description: "Aang, Katara ve Sokka; Ateş Ulusu'na karşı verilen savaşta Su Bükme sanatını öğrenmeye başlar.", rating: 9.3, duration: "20 Bölüm" },
    { id: 10014, title: "Avatar: Son Hava Bükücü - 2. Kitap (Toprak)", year: 2006, genre: "Animasyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/989mshYFm6vO2y9m89M7S9M6vO2.jpg", description: "Aang, Toprak Bükme'yi öğrenmek için Toph ile tanışır ve Ba Sing Se yolculuğu başlar.", rating: 9.3, duration: "20 Bölüm" },
    { id: 10015, title: "Avatar: Son Hava Bükücü - 3. Kitap (Ateş)", year: 2007, genre: "Animasyon", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/989mshYFm6vO2y9m89M7S9M6vO2.jpg", description: "Zuko ile saf değiştiren Aang ekibi, Ateş Lordu Ozai ile nihai hesaplaşmaya hazırlanır.", rating: 9.3, duration: "21 Bölüm" },
    { id: 10016, title: "Avatar: The Last Airbender", year: 2024, genre: "Macera", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/czPST9YfD8M7S9M6vO2y9m89M7.jpg", description: "Aang'in efsanevi yolculuğunun Netflix yapımı canlı aksiyon uyarlaması.", rating: 7.2, duration: "1 Sezon" },
    { id: 1002, title: "Arakçılar (Shoplifters)", year: 2018, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Marjinal bir ailenin hayatta kalma hikayesi.", rating: 8.0, duration: "2s 1d" },
    { id: 1003, title: "Akıl Oyunları", year: 2001, genre: "Biyografi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Matematik dehası John Nash'in hayatı.", rating: 8.2, duration: "2s 15d" },
    { id: 1004, title: "Amelie", year: 2001, genre: "Romantik", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hayatı iyilik yaparak değiştiren bir garson.", rating: 8.3, duration: "2s 2d" },
    { id: 1005, title: "Alien", year: 1979, genre: "Bilim Kurgu", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Uzayda korkunç bir yaratıkla yüzleşme.", rating: 8.5, duration: "1s 57d" },
    { id: 1006, title: "American Psycho", year: 2000, genre: "Suç", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Patrick Bateman'ın karanlık iç dünyası.", rating: 7.6, duration: "1s 41d" },
    { id: 1007, title: "Arrival", year: 2016, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dünya dışı iletişim ve zaman.", rating: 7.9, duration: "1s 56d" },
    { id: 1008, title: "Ahlat Ağacı", year: 2018, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yazar olmaya çalışan bir gencin memleketiyle çatışması.", rating: 8.0, duration: "3s 8d" },
    { id: 1009, title: "Açlık Oyunları", year: 2012, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hayatta kalma mücadelesi ve isyan.", rating: 7.2, duration: "2s 22d" },
    { id: 1010, title: "Aşk (Her)", year: 2013, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yapay zekaya aşık olan bir adamın hikayesi.", rating: 8.0, duration: "2s 6d" },
    { id: 1011, title: "Argo", year: 2012, genre: "Gerilim", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Tahran'da film çekimi süsüyle kurtarma operasyonu.", rating: 7.7, duration: "2s" },
    { id: 1012, title: "Apocalypse Now", year: 1979, genre: "Savaş", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Vietnam savaşının kalbine bir yolculuk.", rating: 8.4, duration: "2s 27d" },
    { id: 1013, title: "Alacakaranlık", year: 2008, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İnsan ve vampir arasındaki imkansız aşk.", rating: 5.3, duration: "2s 2d" },
    { id: 1014, title: "Anayurt Oteli", year: 1987, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zebercet'in içsel yalnızlığı ve çöküşü.", rating: 8.1, duration: "1s 34d" },
    { id: 1015, title: "Aquaman", year: 2018, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Okyanuslar kralının taht mücadelesi.", rating: 6.8, duration: "2s 23d" },
    { id: 1016, title: "Adalet (The Equalizer)", year: 2014, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kendi adaletini arayan bir adam.", rating: 7.2, duration: "2s 12d" },
    { id: 1017, title: "Ayrılık (A Separation)", year: 2011, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İran'da bir ailenin parçalanma süreci.", rating: 8.3, duration: "2s 3d" },
    { id: 1018, title: "Ateşten Geçenler", year: 2004, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eski bir itfaiyecinin fedakarlık hikayesi.", rating: 7.0, duration: "1s 50d" },
    { id: 1019, title: "Alita: Savaş Meleği", year: 2019, genre: "Bilim Kurgu", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Geçmişini arayan bir siborg savaşçı.", rating: 7.3, duration: "2s 2d" },

    // --- B ---
    { id: 1020, title: "Bıçak Sırtı (Blade Runner)", year: 1982, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Replikan avcısı Deckard'ın distopyası.", rating: 8.1, duration: "1s 57d" },
    { id: 1021, title: "Büyük Lebowski", year: 1998, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "The Dude ve çalınan halısı.", rating: 8.1, duration: "1s 57d" },
    { id: 1022, title: "Batı Yakası Hikayesi", year: 2021, genre: "Müzikal", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Romeo ve Juliet'in modern uyarlaması.", rating: 7.2, duration: "2s 36d" },
    { id: 1023, title: "Braveheart", year: 1995, genre: "Tarih", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İskoçya'nın bağımsızlık mücadelesi.", rating: 8.4, duration: "2s 58d" },
    { id: 1024, title: "Buz Devri", year: 2002, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Buzul çağında komik bir göç hikayesi.", rating: 7.5, duration: "1s 21d" },
    { id: 1025, title: "Barbie", year: 2023, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Barbie dünyasından gerçek dünyaya yolculuk.", rating: 6.9, duration: "1s 54d" },
    { id: 1026, title: "Babam ve Oğlum", year: 2005, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kuşaklar arası hüzünlü bir aile dramı.", rating: 8.2, duration: "1s 48d" },
    { id: 1027, title: "Bir Zamanlar Anadolu'da", year: 2011, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bozkırda bir ceset arama gecesi.", rating: 7.9, duration: "2s 37d" },
    { id: 1028, title: "Bana Bak (Look at Me)", year: 2018, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Görünür olma ve kimlik arayışı.", rating: 6.5, duration: "1s 30d" },
    { id: 1029, title: "Beş Şehir", year: 2009, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Birbirine bağlı beş farklı hayat.", rating: 7.3, duration: "1s 35d" },
    { id: 1030, title: "Bal", year: 2010, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kaybolan babasını arayan Yusuf'un sessiz yolculuğu.", rating: 7.2, duration: "1s 43d" },
    { id: 1031, title: "Belfast", year: 2021, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "1960'lar İrlanda'sında çocukluk.", rating: 7.3, duration: "1s 38d" },
    { id: 1032, title: "Babylon", year: 2022, genre: "Dram", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hollywood'un görkemli ve vahşi dönemi.", rating: 7.2, duration: "3s 9d" },
    { id: 1033, title: "Birdman", year: 2014, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eski bir süper kahraman oyuncusunun Broadway mücadelesi.", rating: 7.7, duration: "1s 59d" },
    { id: 1034, title: "Black Panther", year: 2018, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Wakanda kralının destanı.", rating: 7.3, duration: "2s 14d" },
    { id: 1035, title: "Bebek Firarda", year: 1994, genre: "Komedi", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Şehirde tek başına macera yaşayan bir bebek.", rating: 6.2, duration: "1s 39d" },
    { id: 1036, title: "Büyük Büyük Budapeşte Oteli", year: 2014, genre: "Komedi", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Efsanevi konsiyerj Gustave ve lobicisi Zero.", rating: 8.1, duration: "1s 39d" },
    { id: 1037, title: "Beni Adınla Çağır", year: 2017, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İtalya yazında unutulmaz bir ilk aşk.", rating: 7.9, duration: "2s 12d" },

    // --- C ---
    { id: 1038, title: "Good Will Hunting (Can Dostum)", year: 1997, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dahi bir kapıcının kendini bulma süreci.", rating: 8.3, duration: "2s 6d" },
    { id: 1039, title: "Casablanca", year: 1942, genre: "Romantik", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Savaşın gölgesinde unutulmaz bir veda.", rating: 8.5, duration: "1s 42d" },
    { id: 1040, title: "Caniko", year: 2024, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eğlenceli bir aile hikayesi.", rating: 6.0, duration: "1s 45d" },
    { id: 1041, title: "Cehennem Melekleri", year: 2010, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eski toprak aksiyon yıldızları bir arada.", rating: 6.5, duration: "1s 43d" },
    { id: 1042, title: "Captain America", year: 2011, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İlk Yenilmez'in doğuşu.", rating: 6.9, duration: "2s 4d" },
    { id: 1043, title: "Arabalar (Cars)", year: 2006, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Şimşek McQueen'in dostluk yarışı.", rating: 7.1, duration: "1s 57d" },
    { id: 1044, title: "Coco", year: 2017, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Ölüler diyarında müzikal bir yolculuk.", rating: 8.4, duration: "1s 45d" },
    { id: 1045, title: "Ceylan", year: 2023, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir köy hikayesi.", rating: 6.2, duration: "1s 40d" },
    { id: 1046, title: "Cingöz Recai", year: 2017, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Efsanevi hırsızın dönüşü.", rating: 5.2, duration: "1s 53d" },
    { id: 1047, title: "C Blok", year: 1994, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zeki Demirkubuz klasiği.", rating: 7.0, duration: "1s 32d" },
    { id: 1048, title: "Cinderella Man", year: 2005, genre: "Dram", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir boksörün umut dolu mücadelesi.", rating: 8.0, duration: "2s 24d" },
    { id: 1049, title: "Closer", year: 2004, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dört yabancının karmaşık ilişkileri.", rating: 7.2, duration: "1s 44d" },
    { id: 1050, title: "Constantine", year: 2005, genre: "Fantastik", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İblis avcısı John Constantine.", rating: 7.0, duration: "2s 1d" },
    { id: 1051, title: "Cold War (Soğuk Savaş)", year: 2018, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Siyasi baskı altında bir aşk hikayesi.", rating: 7.5, duration: "1s 29d" },
    { id: 1052, title: "Cloverfield", year: 2008, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "New York'ta dev canavar istilası.", rating: 7.0, duration: "1s 25d" },
    { id: 1053, title: "Chinatown", year: 1974, genre: "Suç", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir dedektiflik başyapıtı.", rating: 8.2, duration: "2s 10d" },
    { id: 1054, title: "Cargo", year: 2017, genre: "Gerilim", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Avustralya'da zombi salgını.", rating: 6.3, duration: "1s 45d" },

    // --- D ---
    { id: 1055, title: "Dune", year: 2021, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/d5PBICt6BhSBlI9vVpA9pA9pA.jpg", description: "Arrakis gezegeninde epik bir savaş.", rating: 8.0, duration: "2s 35d" },
    { id: 1056, title: "Django: Zincirsiz", year: 2012, genre: "Western", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir kölenin intikam yolculuğu.", rating: 8.4, duration: "2s 45d" },
    { id: 1057, title: "Deadpool", year: 2016, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Küfürbaz kahramanın intikamı.", rating: 8.0, duration: "1s 48d" },
    { id: 1058, title: "Dunkirk", year: 2017, genre: "Savaş", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İkinci Dünya Savaşı'nda tahliye operasyonu.", rating: 7.8, duration: "1s 46d" },
    { id: 1059, title: "Dağ", year: 2012, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Teröre karşı omuz omuza bir mücadele.", rating: 7.6, duration: "1s 30d" },
    { id: 1060, title: "Dabbe", year: 2006, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dijital kıyamet ve cin istilası.", rating: 5.0, duration: "1s 40d" },
    { id: 1061, title: "Dondurmam Gaymak", year: 2006, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir dondurmacının trajikomik savaşı.", rating: 7.0, duration: "1s 50d" },
    { id: 1062, title: "Deliha", year: 2014, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zeliha'nın komik aşk maceraları.", rating: 4.5, duration: "1s 47d" },
    { id: 1063, title: "Danimarkalı Kız", year: 2015, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Einar Wegener'in cesur dönüşümü.", rating: 7.1, duration: "1s 59d" },
    { id: 1064, title: "Dr. Strangelove", year: 1964, genre: "Savaş", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Nükleer kıyamet üzerine kara mizah.", rating: 8.4, duration: "1s 35d" },
    { id: 1065, title: "Dangal", year: 2016, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Güreşçi kızları yetiştiren bir baba.", rating: 8.3, duration: "2s 41d" },
    { id: 1066, title: "Drive", year: 2011, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sessiz bir şoför ve suç dünyası.", rating: 7.8, duration: "1s 40d" },
    { id: 1067, title: "Donnie Darko", year: 2001, genre: "Bilim Kurgu", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zaman yolculuğu ve psikolojik sanrılar.", rating: 8.0, duration: "1s 53d" },
    { id: 1068, title: "Doğu Ekspresinde Cinayet", year: 2017, genre: "Suç", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Poirot'un trendeki gizemli davası.", rating: 6.7, duration: "1s 54d" },
    { id: 1069, title: "Dikey Limit", year: 2000, genre: "Aksiyon", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "K2 zirvesinde amansız kurtarma.", rating: 5.9, duration: "2s 4d" },

    // --- E ---
    { id: 1070, title: "E.T.", year: 1982, genre: "Bilim Kurgu", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dünyada mahsur kalan sevimli uzaylı.", rating: 7.9, duration: "1s 55d" },
    { id: 1071, title: "Eşkiya", year: 1996, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hapisten çıkan bir eşkiyanın İstanbul macerası.", rating: 8.2, duration: "2s 8d" },
    { id: 1072, title: "Ejderha Dövmeli Kız", year: 2011, genre: "Gerilim", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Karanlık bir cinayet araştırması.", rating: 7.8, duration: "2s 38d" },
    { id: 1073, title: "Everything Everywhere All at Once", year: 2022, genre: "Bilim Kurgu", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Çoklu evrenlerde zihin açıcı bir serüven.", rating: 7.8, duration: "2s 19d" },
    { id: 1074, title: "Eternal Sunshine of the Spotless Mind", year: 2004, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Anıları sildirmenin melankolisi.", rating: 8.3, duration: "1s 48d" },
    { id: 1075, title: "Ex Machina", year: 2014, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yapay zeka ve insan doğası deneyi.", rating: 7.7, duration: "1s 48d" },
    { id: 1076, title: "Eyes Wide Shut", year: 1999, genre: "Gerilim", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kubrick'in gizem dolu son filmi.", rating: 7.5, duration: "2s 39d" },
    { id: 1077, title: "Elemental", year: 2023, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Farklı elementlerin uyum hikayesi.", rating: 7.0, duration: "1s 41d" },
    { id: 1078, title: "Ejderhanı Nasıl Eğitirsin", year: 2010, genre: "Animasyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hıçkıdık ve Dişsiz'in dostluğu.", rating: 8.1, duration: "1s 38d" },
    { id: 1079, title: "Edge of Tomorrow", year: 2014, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zaman döngüsünde uzaylı savaşı.", rating: 7.9, duration: "1s 53d" },

    // --- GENEL KATALOG (F-J) ---
    { id: 1100, title: "Fury", year: 2014, genre: "Savaş", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İkinci Dünya Savaşı'nda bir tank mürettebatı.", rating: 7.6, duration: "2s 14d" },
    { id: 1101, title: "Fırtına", year: 2006, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Fırtınalı bir aşk hikayesi.", rating: 6.8, duration: "1s 56d" },
    { id: 1102, title: "Fakat Müzeyyen Bu Derin Bir Tutku", year: 2014, genre: "Romantik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir yazarın Müzeyyen ile olan tutkulu aşkı.", rating: 6.5, duration: "1s 45d" },
    { id: 1103, title: "Felekten Bir Gece", year: 2009, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Las Vegas'ta kontrolden çıkan bekarlığa veda partisi.", rating: 7.7, duration: "1s 40d" },
    { id: 1104, title: "Frankenstein", year: 1931, genre: "Korku", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yapay yaşamın trajik hikayesi.", rating: 7.8, duration: "1s 10d" },
    { id: 1105, title: "Frances Ha", year: 2012, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "New York'ta hayallerinin peşinden koşan bir kadın.", rating: 7.4, duration: "1s 26d" },
    { id: 1106, title: "Free Guy", year: 2021, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kendi dünyasının bir oyun olduğunu anlayan bir memur.", rating: 7.1, duration: "1s 55d" },
    { id: 1107, title: "Fences", year: 2016, genre: "Dram", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir babanın ailesi ve hayalleriyle olan kavgası.", rating: 7.2, duration: "2s 19d" },
    { id: 1108, title: "Fright Night", year: 1985, genre: "Korku", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Komşusunun vampir olduğunu keşfeden bir genç.", rating: 7.0, duration: "1s 46d" },
    { id: 1109, title: "Gemide", year: 1998, genre: "Suç", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zorunlu bir birliktelik ve gemideki gerilim.", rating: 8.0, duration: "1s 15d" },
    { id: 1110, title: "Gelibolu", year: 1981, genre: "Savaş", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Çanakkale savaşında iki dostun hikayesi.", rating: 7.4, duration: "1s 50d" },
    { id: 1111, title: "Göklerin Hakimi", year: 2004, genre: "Biyografi", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Havacı Howard Hughes'ın hayatı.", rating: 7.5, duration: "2s 50d" },
    { id: 1112, title: "Görünmez Adam", year: 2020, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Görünmez bir tehdidin yarattığı psikolojik dehşet.", rating: 7.1, duration: "2s 4d" },
    { id: 1113, title: "Ghostbusters", year: 1984, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "New York'u hayaletlerden temizleyen ekip.", rating: 7.8, duration: "1s 45d" },
    { id: 1114, title: "Get Out", year: 2017, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Beklenmedik bir misafirlikteki karanlık sırlar.", rating: 7.7, duration: "1s 44d" },
    { id: 1115, title: "Gökdelen", year: 2018, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yanan bir gökdelende hayatta kalma savaşı.", rating: 5.8, duration: "1s 42d" },
    { id: 1116, title: "Godzilla", year: 2014, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dev canavarın yeryüzündeki dehşeti.", rating: 6.4, duration: "2s 3d" },
    { id: 1117, title: "Güneşin Oğlu", year: 2008, genre: "Bilim Kurgu", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Onur Ünlü'nün sürreal dünyasından bir hikaye.", rating: 6.9, duration: "1s 30d" },
    { id: 1118, title: "Girdap", year: 2008, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İnanç ve kimlik arasındaki bir gencin hikayesi.", rating: 6.5, duration: "1s 45d" },
    { id: 1119, title: "Harakiri", year: 1962, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Samuray onuru ve feodal sisteme eleştiri.", rating: 8.6, duration: "2s 13d" },
    { id: 1120, title: "Hizmetçi (The Handmaiden)", year: 2016, genre: "Dram", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Karmaşık bir intikam ve aşk hikayesi.", rating: 8.1, duration: "2s 25d" },
    { id: 1121, title: "Hükümet Kadın", year: 2013, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Güneydoğu'da bir kasabanın kadın belediye başkanı.", rating: 6.5, duration: "1s 45d" },
    { id: 1122, title: "Hababam Sınıfı", year: 1975, genre: "Komedi", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Efsanevi sınıfın unutulmaz maceraları.", rating: 9.2, duration: "1s 27d" },
    { id: 1123, title: "Hacivat Karagöz Neden Öldürüldü?", year: 2006, genre: "Komedi", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bursa'da Karagöz ve Hacivat'ın hikayesi.", rating: 7.5, duration: "2s 1d" },
    { id: 1124, title: "Hereditary (Ayin)", year: 2018, genre: "Korku", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir ailenin köklerindeki korkunç gerçek.", rating: 7.3, duration: "2s 7d" },
    { id: 1125, title: "Heat (Büyük Hesaplaşma)", year: 1995, genre: "Suç", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Profesyonel bir hırsız ve kararlı bir dedektif.", rating: 8.3, duration: "2s 50d" },
    { id: 1126, title: "Hachiko", year: 2009, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sadık bir köpeğin dokunaklı hikayesi.", rating: 8.1, duration: "1s 33d" },
    { id: 1127, title: "Hulk", year: 2003, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dev yeşil kahramanın öfkesi.", rating: 5.6, duration: "2s 18d" },
    { id: 1128, title: "Howl’s Moving Castle", year: 2004, genre: "Animasyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Miyazaki'den büyülü bir macera.", rating: 8.2, duration: "1s 59d" },
    { id: 1129, title: "Hidden Figures", year: 2016, genre: "Dram", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "NASA'daki siyah kadın matematikçilerin başarısı.", rating: 7.8, duration: "2s 7d" },
    { id: 1130, title: "High School Musical", year: 2006, genre: "Müzikal", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Lisede müzik ve arkadaşlık.", rating: 5.5, duration: "1s 38d" },
    { id: 1131, title: "Hugo", year: 2011, genre: "Macera", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir istasyondaki gizemli yetim çocuğun hikayesi.", rating: 7.5, duration: "2s 6d" },
    { id: 1132, title: "Halloween", year: 1978, genre: "Korku", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Michael Myers ve Cadılar Bayramı kabusu.", rating: 7.7, duration: "1s 31d" },
    { id: 1133, title: "Hannibal", year: 2001, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hannibal Lecter'ın geri dönüşü.", rating: 6.8, duration: "2s 11d" },
    { id: 1134, title: "Işıklar Sönünce", year: 2016, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Karanlıkta gelen bir tehdit.", rating: 6.3, duration: "1s 21d" },
    { id: 1135, title: "Isle of Dogs", year: 2018, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Köpeklerin sürgün edildiği adada bir macera.", rating: 7.8, duration: "1s 41d" },
    { id: 1136, title: "Iron Man", year: 2008, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Tony Stark'ın demir zırhına bürünüşü.", rating: 7.9, duration: "2s 6d" },
    { id: 1137, title: "I, Robot", year: 2004, genre: "Bilim Kurgu", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yapay zeka ve robotların isyanı.", rating: 7.1, duration: "1s 55d" },
    { id: 1138, title: "Imitation Game", year: 2014, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Alan Turing'in Enigma şifresini kırma mücadelesi.", rating: 8.0, duration: "1s 54d" },
    { id: 1139, title: "In Time", year: 2011, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zamanın para yerine geçtiği bir dünya.", rating: 6.7, duration: "1s 49d" },
    { id: 1140, title: "İftarlık Gazoz", year: 2016, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "70'lerde bir Ege kasabasında Ramazan macerası.", rating: 7.5, duration: "1s 55d" },
    { id: 1141, title: "İtirazım Var", year: 2014, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Cinayet çözen alışılmadık bir imam.", rating: 7.8, duration: "1s 50d" },
    { id: 1142, title: "İklimler", year: 2006, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir ilişkinin mevsimler içindeki seyri.", rating: 7.2, duration: "1s 41d" },
    { id: 1143, title: "Joker", year: 2019, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8EkSbiuO6puzt0L.jpg", description: "Arthur Fleck'in kaosa sürüklenişi.", rating: 8.4, duration: "2s 2d" },
    { id: 1144, title: "John Wick", year: 2014, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Emekli bir suikastçının intikamı.", rating: 7.4, duration: "1s 41d" },
    { id: 1145, title: "Jurassic Park", year: 1993, genre: "Macera", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dinozorların yeniden hayata döndüğü ada.", rating: 8.2, duration: "2s 7d" },
    { id: 1146, title: "Jumanji", year: 1995, genre: "Macera", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Büyülü bir oyunun canlanışı.", rating: 7.0, duration: "1s 44d" },
    { id: 1147, title: "Jojo Rabbit", year: 2019, genre: "Komedi", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Savaşın ortasında absürt bir dostluk.", rating: 7.9, duration: "1s 48d" },
    { id: 1148, title: "Jackie Brown", year: 1997, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Havaalanında bir para kaçırma planı.", rating: 7.5, duration: "2s 34d" },
    { id: 1149, title: "Jane Eyre", year: 2011, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Klasik bir aşk ve gurur hikayesi.", rating: 7.3, duration: "2s" },
    { id: 1150, title: "Jason Bourne", year: 2016, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eski ajanın geçmişini arayışı.", rating: 6.6, duration: "2s 3d" },
    { id: 1151, title: "Jaws", year: 1975, genre: "Gerilim", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dev köpek balığının yarattığı korku.", rating: 8.1, duration: "2s 4d" },
    { id: 1152, title: "Jerry Maguire", year: 1996, genre: "Romantik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir spor menajerinin vicdan muhasebesi.", rating: 7.3, duration: "2s 19d" },
    { id: 1153, title: "Jobs", year: 2013, genre: "Biyografi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Steve Jobs'ın teknoloji devrimine giden yolu.", rating: 6.0, duration: "2s 8d" },
    { id: 1154, title: "John Q", year: 2002, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Oğlu için hastaneyi rehin alan bir baba.", rating: 7.1, duration: "1s 56d" },
    { id: 1155, title: "Justice League", year: 2017, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Adalet birliği evreni korumak için toplanıyor.", rating: 6.1, duration: "2s" },
    { id: 1156, title: "Juno", year: 2007, genre: "Komedi", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Beklenmedik bir hamilelik ve büyüme hikayesi.", rating: 7.5, duration: "1s 36d" },

    // --- GENEL KATALOG (K-O) ---
    { id: 1200, title: "Kill Bill", year: 2003, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gelin takma adlı suikastçının intikamı.", rating: 8.2, duration: "2s 1d" },
    { id: 1201, title: "Kelebekler", year: 2018, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yıllardır görüşmeyen üç kardeşin tuhaf yolculuğu.", rating: 7.5, duration: "1s 57d" },
    { id: 1202, title: "Kader", year: 2006, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zeki Demirkubuz'dan saplantılı bir aşk hikayesi.", rating: 7.9, duration: "1s 43d" },
    { id: 1203, title: "Korku Seansı", year: 2013, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Warren çiftinin paranormal vakalarından biri.", rating: 7.5, duration: "1s 52d" },
    { id: 1204, title: "Kaptan Philips", year: 2013, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Somali korsanları tarafından kaçırılan gemi kaptanı.", rating: 7.8, duration: "2s 14d" },
    { id: 1205, title: "Kayıp Balık Nemo", year: 2003, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Okyanusun öbür ucunda kaybolan oğlunu arayan balık.", rating: 8.2, duration: "1s 40d" },
    { id: 1206, title: "King Kong", year: 2005, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kafatası Adası'ndaki devasa gorilin hikayesi.", rating: 7.2, duration: "3s 7d" },
    { id: 1207, title: "Kralın Konuşması", year: 2010, genre: "Biyografi", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kekeme Kral 6. George'un mücadelesi.", rating: 8.0, duration: "1s 58d" },
    { id: 1208, title: "Kutsal Hazine Avcıları", year: 1981, genre: "Macera", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Indiana Jones'un efsanevi ilk macerası.", rating: 8.4, duration: "1s 55d" },
    { id: 1209, title: "Kelebek Etkisi", year: 2004, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Geçmişe giderek hayatını değiştirmeye çalışan bir genç.", rating: 7.6, duration: "1s 53d" },
    { id: 1210, title: "Karayip Korsanları", year: 2003, genre: "Macera", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Jack Sparrow'un ilk büyük korsan serüveni.", rating: 8.1, duration: "2s 23d" },
    { id: 1211, title: "Kesişme: İyi Ki Varsın Eren", year: 2021, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eren Bülbül ve Ferhat Gedik'in kahramanlık hikayesi.", rating: 7.4, duration: "1s 38d" },
    { id: 1212, title: "Kabadayı", year: 2007, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eski bir kabadayının oğlu için verdiği mücadele.", rating: 7.8, duration: "2s 2d" },
    { id: 1213, title: "Kaybedenler Kulübü", year: 2011, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "90'ların fenomen radyo programı ve hayatlar.", rating: 7.6, duration: "1s 50d" },
    { id: 1214, title: "Kelebek (Papillon)", year: 1973, genre: "Biyografi", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hapishaneden kaçmaya çalışan Henri Charrière.", rating: 8.0, duration: "2s 30d" },
    { id: 1215, title: "Kıyamet Meleği", year: 2010, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İnsanlığın son umudu bir melek.", rating: 5.3, duration: "1s 40d" },
    { id: 1216, title: "La La Land", year: 2016, genre: "Müzikal", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hayallerinin peşindeki iki sanatçının aşkı.", rating: 8.0, duration: "2s 8d" },
    { id: 1217, title: "Logan", year: 2017, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Wolverine'in son ve hüzünlü macerası.", rating: 8.1, duration: "2s 17d" },
    { id: 1218, title: "Lucy", year: 2014, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Beyin kapasitesinin %100'ünü kullanan bir kadın.", rating: 6.4, duration: "1s 29d" },
    { id: 1219, title: "Lego Filmi", year: 2014, genre: "Animasyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sıradan bir figürün dünyayı kurtarma görevi.", rating: 7.7, duration: "1s 40d" },
    { id: 1220, title: "Limonata", year: 2015, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Birbirini tanımayan iki kardeşin Balkanlar gezisi.", rating: 7.4, duration: "1s 50d" },
    { id: 1221, title: "Lal Gece", year: 2012, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Çocuk gelin dramı üzerine bir oda filmi.", rating: 7.1, duration: "1s 31d" },
    { id: 1222, title: "Lady Bird", year: 2017, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir genç kızın büyüme ve kendini bulma sancıları.", rating: 7.4, duration: "1s 34d" },
    { id: 1223, title: "Lawrence of Arabia", year: 1962, genre: "Biyografi", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "T.E. Lawrence'ın Arap isyanındaki rolü.", rating: 8.3, duration: "3s 36d" },
    { id: 1224, title: "Letters from Iwo Jima", year: 2006, genre: "Savaş", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Iwo Jima savaşının Japon perspektifinden hikayesi.", rating: 7.8, duration: "2s 21d" },
    { id: 1225, title: "Cehennem Silahı (Lethal Weapon)", year: 1987, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İki zıt polisin amansız ortaklığı.", rating: 7.6, duration: "1s 50d" },
    { id: 1226, title: "Pi'nin Yaşamı", year: 2012, genre: "Macera", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Okyanusta bir kaplanla hayatta kalma mücadelesi.", rating: 7.9, duration: "2s 7d" },
    { id: 1227, title: "Lincoln", year: 2012, genre: "Biyografi", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Abraham Lincoln'ün iç savaş sonu mücadelesi.", rating: 7.3, duration: "2s 30d" },
    { id: 1228, title: "Little Women", year: 2019, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dört kız kardeşin büyüme hikayesi.", rating: 7.8, duration: "2s 15d" },
    { id: 1229, title: "Looper", year: 2012, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zaman yolculuğu yapan suikastçıların hikayesi.", rating: 7.4, duration: "1s 59d" },
    { id: 1230, title: "Lord of War", year: 2005, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Silah tüccarı Yuri Orlov'un yükselişi.", rating: 7.6, duration: "2s 2d" },
    { id: 1231, title: "Love Actually", year: 2003, genre: "Romantik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Londra'da birbirine bağlı Noel hikayeleri.", rating: 7.6, duration: "2s 15d" },
    { id: 1232, title: "Limit Yok (Limitless)", year: 2011, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gizemli bir hapla gelen üstün zeka.", rating: 7.4, duration: "1s 45d" },
    { id: 1233, title: "Matrix", year: 1999, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/f89U3Y9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gerçeklik ve simülasyon arasındaki savaş.", rating: 8.7, duration: "2s 16d" },
    { id: 1234, title: "Mad Max: Fury Road", year: 2015, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Durmaksızın devam eden bir çöl takibi.", rating: 8.1, duration: "2s" },
    { id: 1235, title: "Midsommar", year: 2019, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İsveç'te güneşin hiç batmadığı bir kabus.", rating: 7.1, duration: "2s 28d" },
    { id: 1236, title: "Mulan", year: 1998, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Babasının yerine savaşa giden cesur kız.", rating: 7.6, duration: "1s 28d" },
    { id: 1237, title: "Mustang", year: 2015, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Baskıcı bir ailedeki beş kız kardeşin özgürlük arayışı.", rating: 7.6, duration: "1s 37d" },
    { id: 1238, title: "Musallat", year: 2007, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Cin musallatı üzerine bir Türk korku klasiği.", rating: 6.1, duration: "1s 35d" },
    { id: 1239, title: "Milyoner (Slumdog Millionaire)", year: 2008, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hindistan sokaklarından bilgi yarışmasına bir hayat.", rating: 8.0, duration: "2s" },
    { id: 1240, title: "Malefiz", year: 2014, genre: "Fantastik", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Uyuyan Güzel'in hikayesi kötünün gözünden.", rating: 7.0, duration: "1s 37d" },
    { id: 1241, title: "Man of Steel", year: 2013, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Superman'in modern başlangıç hikayesi.", rating: 7.1, duration: "2s 23d" },
    { id: 1242, title: "Manchester by the Sea", year: 2016, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yas ve aile bağları üzerine hüzünlü bir film.", rating: 7.8, duration: "2s 17d" },
    { id: 1243, title: "Marie Antoinette", year: 2006, genre: "Biyografi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Fransa Kraliçesi'nin renkli ve hüzünlü yaşamı.", rating: 6.5, duration: "2s 3d" },
    { id: 1244, title: "Marslı", year: 2015, genre: "Bilim Kurgu", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Mars'ta tek başına kalan bir astronotun zekası.", rating: 8.0, duration: "2s 24d" },
    { id: 1245, title: "Maske", year: 1994, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sıradan bir bankacının büyülü bir maskeyle gelen gücü.", rating: 6.9, duration: "1s 41d" },
    { id: 1246, title: "Memento", year: 2000, genre: "Gizem", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kısa süreli hafıza kaybı yaşayan bir adamın gerçeği arayışı.", rating: 8.4, duration: "1s 53d" },
    { id: 1247, title: "Men in Black", year: 1997, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dünya'daki uzaylıları kontrol eden gizli ajanlar.", rating: 7.3, duration: "1s 38d" },
    { id: 1248, title: "Minari", year: 2020, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Amerika'da bir Kore halkı ailesinin çiftlik hayali.", rating: 7.5, duration: "1s 55d" },
    { id: 1249, title: "Azınlık Raporu", year: 2002, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Suçun önceden bilindiği bir gelecek tasarımı.", rating: 7.7, duration: "2s 25d" },
    { id: 1250, title: "Mission Impossible", year: 1996, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Ethan Hunt'ın imkansız görevleri başlıyor.", rating: 7.1, duration: "1s 50d" },
    { id: 1251, title: "Moonlight", year: 2016, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir gencin üç farklı hayat döneminden geçişi.", rating: 7.4, duration: "1s 51d" },
    { id: 1252, title: "Mucize", year: 2015, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir öğretmenin köy okulu ve Aziz'in hikayesi.", rating: 7.6, duration: "2s 12d" },
    { id: 1253, title: "Mavi En Sıcak Renktir", year: 2013, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İki kadının uzun yıllara yayılan aşk hikayesi.", rating: 7.7, duration: "3s" },
    { id: 1254, title: "Nefes: Vatan Sağolsun", year: 2009, genre: "Savaş", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sınır karakolundaki askerlerin dramatik savaşı.", rating: 8.0, duration: "2s 8d" },
    { id: 1255, title: "Neredesin Firuze", year: 2004, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Unkapanı dünyasına renkli ve hüzünlü bir bakış.", rating: 8.0, duration: "1s 50d" },
    { id: 1256, title: "No Country for Old Men", year: 2007, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Amansız bir suikastçı ve tesadüfi bir para.", rating: 8.2, duration: "2s 2d" },
    { id: 1257, title: "Nightcrawler", year: 2014, genre: "Gerilim", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gece suç görüntülerini çeken bir adamın hırsı.", rating: 7.8, duration: "1s 57d" },
    { id: 1258, title: "Napoleon", year: 2023, genre: "Tarih", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Napoleon Bonaparte'ın yükselişi ve aşkı.", rating: 6.4, duration: "2s 38d" },
    { id: 1259, title: "North by Northwest", year: 1959, genre: "Macera", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir reklamcının yanlış kimlik sonucu kaçışı.", rating: 8.3, duration: "2s 16d" },
    { id: 1260, title: "Notting Hill", year: 1999, genre: "Romantik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir kitapçı ile bir film yıldızının aşkı.", rating: 7.2, duration: "2s 4d" },
    { id: 1261, title: "Notebook", year: 2004, genre: "Romantik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Deftere yazılan unutulmaz bir aşk hikayesi.", rating: 7.8, duration: "2s 3d" },
    { id: 1262, title: "Nightmare on Elm Street", year: 1984, genre: "Korku", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Rüyalarda saldıran katil Freddy Krueger.", rating: 7.4, duration: "1s 31d" },
    { id: 1263, title: "Nomadland", year: 2020, genre: "Dram", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Modern göçebe hayatı yaşayan bir kadının hikayesi.", rating: 7.3, duration: "1s 47d" },
    { id: 1264, title: "Nope", year: 2022, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gökyüzündeki gizemli bir varlığın dehşeti.", rating: 6.8, duration: "2s 10d" },
    { id: 1265, title: "Oppenheimer", year: 2023, genre: "Biyografi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8EkSbiuO6puzt0L.jpg", description: "Atom bombasının babası J. Robert Oppenheimer.", rating: 8.3, duration: "3s" },
    { id: 1266, title: "Oldboy", year: 2003, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "15 yıl hapis tutulan bir adamın intikamı.", rating: 8.4, duration: "2s" },
    { id: 1267, title: "Organize İşler", year: 2005, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İstanbul'da bir dolandırıcılık çetesi hikayesi.", rating: 7.4, duration: "1s 54d" },
    { id: 1268, title: "Okul Tıraşı", year: 2021, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yatılı okulda bir arkadaşlık ve sistem eleştirisi.", rating: 7.1, duration: "1s 25d" },
    { id: 1269, title: "Otomatik Portakal", year: 1971, genre: "Bilim Kurgu", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Şiddet kültürü ve beyin yıkama üzerine bir başyapıt.", rating: 8.3, duration: "2s 16d" },
    { id: 1270, title: "Once Upon a Time in Hollywood", year: 2019, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "60'lar Hollywood'unun melankolik hikayesi.", rating: 7.6, duration: "2s 41d" },
    { id: 1271, title: "Once Upon a Time in America", year: 1984, genre: "Suç", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "New York'ta bir gangster serüveni.", rating: 8.4, duration: "3s 49d" },

    // --- GENEL KATALOG (P-R) ---
    { id: 1300, title: "Pan'ın Labirenti", year: 2006, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İspanya İç Savaşı sonrası masalsı bir kaçış.", rating: 8.2, duration: "1s 58d" },
    { id: 1301, title: "Prisoners", year: 2013, genre: "Gerilim", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kızları kaybolan bir babanın sınırları zorlayan arayışı.", rating: 8.1, duration: "2s 33d" },
    { id: 1302, title: "Pera Palas'ta Gece Yarısı", year: 2022, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Tarihi otelde zaman yolculuğu ve gizem.", rating: 7.0, duration: "1 Sezon" },
    { id: 1303, title: "Pek Yakında", year: 2014, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eski bir figüranın sinema aşkı ve ailesini geri kazanma çabası.", rating: 7.3, duration: "2s 15d" },
    { id: 1304, title: "Pi", year: 1998, genre: "Bilim Kurgu", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sayıların gizemini çözmeye çalışan bir matematikçi.", rating: 7.5, duration: "1s 24d" },
    { id: 1305, title: "Pearl Harbor", year: 2001, genre: "Savaş", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İkinci Dünya Savaşı'nda destansı bir aşk ve savaş hikayesi.", rating: 6.2, duration: "3s 3d" },
    { id: 1306, title: "Peter Pan", year: 2003, genre: "Macera", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Düşler Ülkesi'nde hiç büyümeyen çocuğun macerası.", rating: 6.8, duration: "1s 53d" },
    { id: 1307, title: "Philadelphia", year: 1993, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Haksızlığa karşı hukuk mücadelesi.", rating: 7.7, duration: "2s 5d" },
    { id: 1308, title: "Pinocchio", year: 1940, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gerçek bir çocuk olmak isteyen kukla.", rating: 7.5, duration: "1s 28d" },
    { id: 1309, title: "Planet of the Apes", year: 1968, genre: "Bilim Kurgu", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Maymunların hüküm sürdüğü bir gelecekte mahsur kalış.", rating: 8.0, duration: "1s 52d" },
    { id: 1310, title: "Platoon", year: 1986, genre: "Savaş", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Vietnam Savaşı'nın askerler üzerindeki yıkıcı etkisi.", rating: 8.1, duration: "2s" },
    { id: 1311, title: "Point Break", year: 1991, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sörfçü banka soyguncuları ve gizli bir ajan.", rating: 7.2, duration: "2s 2d" },
    { id: 1312, title: "Poltergeist", year: 1982, genre: "Korku", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Huzurlu bir evin karanlık güçler tarafından istilası.", rating: 7.3, duration: "1s 54d" },
    { id: 1313, title: "Poseidon", year: 2006, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Alabora olan dev gemide can pazarı.", rating: 5.7, duration: "1s 38d" },
    { id: 1314, title: "Predator", year: 1987, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Ormanda görünmez bir avcıya karşı mücadele.", rating: 7.8, duration: "1s 47d" },
    { id: 1315, title: "Pretty Woman", year: 1990, genre: "Romantik", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Modern bir Külkedisi hikayesi.", rating: 7.1, duration: "1s 59d" },
    { id: 1316, title: "Primal Fear", year: 1996, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Cinayet ve şizofreni üzerine sarsıcı bir dava.", rating: 7.7, duration: "2s 9d" },
    { id: 1317, title: "Prometheus", year: 2012, genre: "Bilim Kurgu", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İnsanlığın kökenini arayan uzay yolculuğu.", rating: 7.0, duration: "2s 4d" },
    { id: 1318, title: "Public Enemies", year: 2009, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Halk kahramanı ilan edilen banka soyguncusu John Dillinger.", rating: 7.0, duration: "2s 20d" },
    { id: 1319, title: "Roma", year: 2018, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "70'ler Meksika'sında bir hizmetçinin hayatı.", rating: 7.7, duration: "2s 15d" },
    { id: 1320, title: "Rain Man", year: 1988, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bencil bir adam ve otistik abisinin yol hikayesi.", rating: 8.0, duration: "2s 13d" },
    { id: 1321, title: "Ratatouille", year: 2007, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Aşçı olma hayali kuran bir farenin hikayesi.", rating: 8.1, duration: "1s 51d" },
    { id: 1322, title: "Ray", year: 2004, genre: "Biyografi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Efsanevi müzisyen Ray Charles'ın yaşamı.", rating: 7.7, duration: "2s 32d" },
    { id: 1323, title: "Ready Player One", year: 2018, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sanal bir dünyadaki büyük hazine avı.", rating: 7.4, duration: "2s 20d" },
    { id: 1324, title: "Rear Window", year: 1954, genre: "Gizem", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Komşularını röntgeleyen bir adamın cinayet şüphesi.", rating: 8.5, duration: "1s 52d" },
    { id: 1325, title: "Red", year: 2010, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Emekli ve tehlikeli CIA ajanları göreve dönüyor.", rating: 7.0, duration: "1s 51d" },
    { id: 1326, title: "Remember the Titans", year: 2000, genre: "Dram", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Irkçılığa karşı bir futbol takımının zaferi.", rating: 7.8, duration: "1s 53d" },
    { id: 1327, title: "Road to Perdition", year: 2002, genre: "Suç", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir tetikçinin oğlu için verdiği intikam savaşı.", rating: 7.7, duration: "1s 57d" },
    { id: 1328, title: "RoboCop", year: 1987, genre: "Aksiyon", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yarı robot bir polisin adalet mücadelesi.", rating: 7.6, duration: "1s 42d" },
    { id: 1329, title: "Rocky", year: 1976, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sıfırdan zirveye çıkan boksör Rocky Balboa.", rating: 8.1, duration: "2s" },
    { id: 1330, title: "Rogue One", year: 2016, genre: "Bilim Kurgu", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Ölüm Yıldızı planlarını çalan direniş ekibi.", rating: 7.8, duration: "2s 13d" },
    { id: 1331, title: "Roman Holiday", year: 1953, genre: "Romantik", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Roma seyahatinde bir prenses ve bir gazeteci.", rating: 8.0, duration: "1s 58d" },
    { id: 1332, title: "Romeo + Juliet", year: 1996, genre: "Romantik", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Klasik aşkın modern ve neon bir yorumu.", rating: 6.7, duration: "2s" },
    { id: 1333, title: "Ronin", year: 1998, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kiralık ajanların gizemli bir çanta peşindeki savaşı.", rating: 7.2, duration: "2s 2d" },
    { id: 1334, title: "Room", year: 2015, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yıllarca hapsedilen bir anne ve oğlunun özgürlük mücadelesi.", rating: 8.1, duration: "1s 58d" },
    { id: 1335, title: "Rosemary's Baby", year: 1968, genre: "Korku", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hamile bir kadının çevresindeki şeytani kumpas.", rating: 8.0, duration: "2s 17d" },
    { id: 1336, title: "Rush", year: 2013, genre: "Biyografi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Lauda ve Hunt arasındaki efsanevi F1 rekabeti.", rating: 8.1, duration: "2s 3d" },
    { id: 4011, title: "Recep İvedik 1", year: 2008, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Agresif ama bir o kadar da komik Recep İvedik'in maceraları başlıyor.", rating: 4.9, duration: "1s 41d" },
    { id: 4012, title: "Recep İvedik 2", year: 2009, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Recep İvedik, ninesinin isteklerini yerine getirmeye çalışıyor.", rating: 4.5, duration: "1s 45d" },
    { id: 4013, title: "Recep İvedik 3", year: 2010, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yalnızlıktan kurtulmaya çalışan Recep İvedik'in komik hikayesi.", rating: 4.2, duration: "1s 35d" },
    { id: 4014, title: "Recep İvedik 4", year: 2014, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Mahalledeki çocuk futbol takımını kurtarmak için ıssız adaya giden Recep.", rating: 3.8, duration: "1s 57d" },
    { id: 4015, title: "Recep İvedik 5", year: 2017, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Milli sporcuların yerine turnuvaya katılan Recep ve arkadaşlarının macerası.", rating: 3.4, duration: "1s 54d" },
    { id: 4016, title: "Recep İvedik 6", year: 2019, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yanlışlıkla Kenya'ya giden Recep İvedik'in vahşi doğadaki komedisi.", rating: 3.0, duration: "1s 50d" },
    { id: 4017, title: "Recep İvedik 7", year: 2022, genre: "Komedi", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Şehir hayatından bıkan Recep'in köydeki maceraları.", rating: 4.8, duration: "2s 13d" },

    // --- GENEL KATALOG (S) ---
    { id: 1400, title: "Sarmaşık", year: 2015, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hacizli bir gemide mahsur kalan denizcilerin psikolojik savaşı.", rating: 7.9, duration: "1s 45d" },
    { id: 1401, title: "Sivas", year: 2014, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir çocuk ve dövüş köpeği Sivas'ın dostluğu.", rating: 7.2, duration: "1s 37d" },
    { id: 1402, title: "Süt", year: 2008, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yusuf'un büyüme ve aidiyet hikayesi.", rating: 6.8, duration: "1s 42d" },
    { id: 1403, title: "Sakar Şakir", year: 1977, genre: "Komedi", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kemal Sunal klasiği; her işi birbirine katan Şakir.", rating: 8.5, duration: "1s 19d" },
    { id: 1404, title: "Salako", year: 1974, genre: "Komedi", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Saf kahraman Salako'nun eşkiyalık ve aşk hikayesi.", rating: 7.9, duration: "1s 26d" },
    { id: 1405, title: "Samsara", year: 2011, genre: "Belgesel", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dünyanın farklı yerlerinden görsel bir şölen.", rating: 8.4, duration: "1s 42d" },
    { id: 1406, title: "Scream (Çığlık)", year: 1996, genre: "Korku", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Maskeli bir katilin korku filmi klişeleriyle örülü dehşeti.", rating: 7.4, duration: "1s 51d" },
    { id: 1407, title: "Seven Samurai", year: 1954, genre: "Aksiyon", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Köyü haydutlardan korumak için tutulan yedi samuray.", rating: 8.6, duration: "3s 27d" },
    { id: 1408, title: "Sherlock Holmes", year: 2009, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Efsanevi dedektifin Robert Downey Jr. yorumu.", rating: 7.6, duration: "2s 8d" },
    { id: 1409, title: "Shrek", year: 2001, genre: "Animasyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yeşil dev Shrek'in bataklığını kurtarma macerası.", rating: 7.9, duration: "1s 30d" },
    { id: 1410, title: "Signs (İşaretler)", year: 2002, genre: "Bilim Kurgu", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Tarlada beliren gizemli şekiller ve inanç sorgusu.", rating: 6.8, duration: "1s 46d" },
    { id: 1411, title: "Sin City", year: 2005, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Günah Şehri'nde yolları kesişen karanlık karakterler.", rating: 8.0, duration: "2s 4d" },
    { id: 1412, title: "Singin' in the Rain", year: 1952, genre: "Müzikal", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sinemanın altın çağından unutulmaz bir müzikal.", rating: 8.3, duration: "1s 43d" },
    { id: 1413, title: "Sixth Sense (Altıncı His)", year: 1999, genre: "Gerilim", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Ölüleri gören bir çocuk ve psikoloğu.", rating: 8.2, duration: "1s 47d" },
    { id: 1414, title: "Skyfall", year: 2012, genre: "Aksiyon", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "James Bond'un geçmişiyle yüzleştiği operasyon.", rating: 7.8, duration: "2s 23d" },
    { id: 1415, title: "Sleepy Hollow", year: 1999, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Başsız Süvari efsanesi ve dedektif Ichabod Crane.", rating: 7.3, duration: "1s 45d" },
    { id: 1416, title: "Snatch", year: 2000, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Çalıntı bir elmasın peşindeki yeraltı dünyası.", rating: 8.2, duration: "1s 44d" },
    { id: 1417, title: "Snow White", year: 1937, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Pamuk Prenses ve Yedi Cüceler'in klasik masalı.", rating: 7.6, duration: "1s 23d" },
    { id: 1418, title: "Solaris", year: 1972, genre: "Bilim Kurgu", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Uzak bir gezegende bellek ve bilinçaltı yolculuğu.", rating: 8.0, duration: "2s 47d" },
    { id: 1419, title: "Soul", year: 2020, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yaşamın anlamını arayan bir müzik öğretmeninin ruhu.", rating: 8.0, duration: "1s 40d" },
    { id: 1420, title: "Sound of Music", year: 1965, genre: "Müzikal", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Avusturya Alpleri'nde müzik ve sevgi dolu bir aile.", rating: 8.1, duration: "2s 52d" },
    { id: 1421, title: "Space Jam", year: 1996, genre: "Animasyon", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Looney Tunes ekibi ve Michael Jordan'ın basketbol maçı.", rating: 6.5, duration: "1s 28d" },
    { id: 1422, title: "Spartacus", year: 1960, genre: "Macera", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Roma İmparatorluğu'na karşı büyük köle isyanı.", rating: 7.9, duration: "3s 17d" },
    { id: 1423, title: "Speed", year: 1994, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hızı kesilirse patlayacak bir otobüste nefes kesen anlar.", rating: 7.3, duration: "1s 56d" },
    { id: 1424, title: "Spider-Man", year: 2002, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Peter Parker'ın kahramanlığa ilk adımı.", rating: 7.4, duration: "2s 1d" },
    { id: 1425, title: "Spirited Away", year: 2001, genre: "Animasyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Büyülü bir dünyada mahsur kalan küçük bir kız.", rating: 8.6, duration: "2s 5d" },
    { id: 1426, title: "Split (Parçalanmış)", year: 2016, genre: "Gerilim", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "23 farklı kişiliğe sahip bir adamın kaçırdığı üç genç.", rating: 7.3, duration: "1s 57d" },
    { id: 1427, title: "Spotlight", year: 2015, genre: "Suç", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kilisedeki taciz skandalını araştıran gazeteciler.", rating: 8.1, duration: "2s 8d" },
    { id: 1428, title: "Stand by Me", year: 1986, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dört çocuğun ormandaki ceset arama yolculuğu.", rating: 8.1, duration: "1s 29d" },
    { id: 1429, title: "Star Trek", year: 2009, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Atılgan'ın mürettebatının köken hikayesi.", rating: 7.9, duration: "2s 7d" },
    { id: 1430, title: "Step Brothers", year: 2008, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Evlenen ebeveynleri sonrası bir araya gelen iki 'yetişkin' çocuk.", rating: 6.9, duration: "1s 38d" },
    { id: 1431, title: "Straw Dogs", year: 1971, genre: "Gerilim", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Şiddete zorlanan barışçıl bir adamın hikayesi.", rating: 7.4, duration: "1s 58d" },
    { id: 1432, title: "Street Fighter", year: 1994, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Efsanevi dövüş oyununun sinema uyarlaması.", rating: 4.1, duration: "1s 42d" },
    { id: 1433, title: "Stuart Little", year: 1999, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir aile tarafından evlat edinilen minik farenin hikayesi.", rating: 6.0, duration: "1s 24d" },
    { id: 1434, title: "Sucker Punch", year: 2011, genre: "Fantastik", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hayal dünyasında özgürlüğünü arayan bir genç kız.", rating: 6.0, duration: "1s 50d" },
    { id: 1435, title: "Suicide Squad", year: 2016, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kötülerin dünyayı kurtarmak için kurduğu ekip.", rating: 5.9, duration: "2s 3d" },
    { id: 1436, title: "Sully", year: 2016, genre: "Biyografi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hudson Nehri'ne mucizevi iniş yapan pilotun hikayesi.", rating: 7.4, duration: "1s 36d" },
    { id: 1437, title: "Sunshine", year: 2007, genre: "Bilim Kurgu", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Güneşi yeniden ateşlemek için giden uzay ekibinin psikolojik savaşı.", rating: 7.2, duration: "1s 47d" },
    { id: 1438, title: "Super 8", year: 2011, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gizemli bir tren kazası ve kasabadaki tuhaf olaylar.", rating: 7.0, duration: "1s 52d" },
    { id: 1439, title: "Superman", year: 1978, genre: "Aksiyon", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Çelik Adam'ın sinemadaki ilk büyük efsanesi.", rating: 7.4, duration: "2s 23d" },
    { id: 1440, title: "Suspiria", year: 1977, genre: "Korku", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gizemli bir bale akademisindeki kanlı sırlar.", rating: 7.3, duration: "1s 32d" },
    { id: 1441, title: "Sweeney Todd", year: 2007, genre: "Müzikal", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Fleet Sokağı'nın şeytani berberinin intikamı.", rating: 7.4, duration: "1s 56d" },

    // --- GENEL KATALOG (T) ---
    { id: 1500, title: "Türk İşi Dondurma", year: 2019, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Avustralya'da yaşayan iki Türk'ün vatan mücadelesi.", rating: 6.8, duration: "2s 2d" },
    { id: 1501, title: "Top Gun: Maverick", year: 2022, genre: "Aksiyon", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Pete 'Maverick' Mitchell'ın gökyüzündeki son macerası.", rating: 8.3, duration: "2s 10d" },
    { id: 1502, title: "Titanik (Titanic)", year: 1997, genre: "Romantik", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Buzdağına çarpan dev gemide filizlenen imkansız aşk.", rating: 7.9, duration: "3s 14d" },
    { id: 1503, title: "Ters Yüz (Inside Out)", year: 2015, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Küçük bir kızın zihnindeki duyguların dünyası.", rating: 8.1, duration: "1s 35d" },
    { id: 1504, title: "Tarik (Tangled)", year: 2010, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Rapunzel'in kulesinden kaçışının modern hikayesi.", rating: 7.7, duration: "1s 40d" },
    { id: 1505, title: "Tarzan", year: 1999, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Ormanda maymunlar tarafından yetiştirilen adamın hikayesi.", rating: 7.3, duration: "1s 28d" },
    { id: 1506, title: "Ted (Ayı Teddy)", year: 2012, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Konuşabilen küfürbaz bir oyuncak ayı ve sahibi.", rating: 6.9, duration: "1s 46d" },
    { id: 1507, title: "Tenet", year: 2020, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zamanın akışını değiştirerek dünyayı kurtarma görevi.", rating: 7.3, duration: "2s 30d" },
    { id: 1508, title: "Terminatör (The Terminator)", year: 1984, genre: "Bilim Kurgu", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gelecekten gelen suikastçı bir robot.", rating: 8.1, duration: "1s 47d" },
    { id: 1509, title: "The Addams Family", year: 1991, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Karanlık ama sevgi dolu sıra dışı ailenin hikayesi.", rating: 6.9, duration: "1s 39d" },
    { id: 1510, title: "The Artist", year: 2011, genre: "Komedi", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Sessiz sinema döneminin hüzünlü ve neşeli mirası.", rating: 7.9, duration: "1s 40d" },
    { id: 1511, title: "The Breakfast Club", year: 1985, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Cezalı beş öğrencinin kütüphanede geçen günü.", rating: 7.8, duration: "1s 37d" },
    { id: 1512, title: "The Deer Hunter", year: 1978, genre: "Savaş", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Vietnam Savaşı'nın askerlerin hayatındaki trajik izleri.", rating: 8.1, duration: "3s 3d" },
    { id: 1513, title: "The Exorcist", year: 1973, genre: "Korku", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir kıza musallat olan şeytanı çıkarma mücadelesi.", rating: 8.1, duration: "2s 2d" },
    { id: 1514, title: "The Fly (Sinek)", year: 1986, genre: "Korku", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Işınlanma deneyi sonrası canavara dönüşen bilim adamı.", rating: 7.6, duration: "1s 36d" },
    { id: 1515, title: "The Fugitive (Kaçak)", year: 1993, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Haksız yere suçlanan bir doktorun gerçeği arayışı.", rating: 7.8, duration: "2s 10d" },
    { id: 1516, title: "The Goonies", year: 1985, genre: "Macera", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir gurup çocuğun efsanevi hazineyi arama serüveni.", rating: 7.7, duration: "1s 54d" },
    { id: 1517, title: "The Help (Duyguların Rengi)", year: 2011, genre: "Dram", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "60'lar Amerika'sında ırkçılık ve kadınların mücadelesi.", rating: 8.1, duration: "2s 26d" },
    { id: 1518, title: "The Incredibles", year: 2004, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Süper güçlere sahip bir ailenin gizli dünyası.", rating: 8.0, duration: "1s 55d" },
    { id: 1519, title: "The Iron Giant", year: 1999, genre: "Animasyon", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bir çocuk ve gökten düşen dev robotun dostluğu.", rating: 8.1, duration: "1s 26d" },
    { id: 1520, title: "The Jungle Book", year: 1967, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Mowgli'nin ormandaki vahşi ve eğlenceli büyüme hikayesi.", rating: 7.6, duration: "1s 18d" },
    { id: 1521, title: "The Karate Kid", year: 1984, genre: "Aksiyon", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Daniel-san ve Bay Miyagi'nin disiplin dolu hikayesi.", rating: 7.3, duration: "2s 6d" },
    { id: 1522, title: "The Little Mermaid", year: 1989, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Deniz kızı Ariel'in insan olma hayali.", rating: 7.6, duration: "1s 23d" },
    { id: 1523, title: "The Mummy (Mumya)", year: 1999, genre: "Macera", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Kadim bir Mısır lanetinin uyanışı.", rating: 7.1, duration: "2s 4d" },
    { id: 1524, title: "The Nice Guys", year: 2016, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "70'ler Los Angeles'ında şanssız iki dedektif.", rating: 7.4, duration: "1s 56d" },
    { id: 1525, title: "The Rock (Kaya)", year: 1996, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Alcatraz hapishanesinde rehin alma krizi.", rating: 7.3, duration: "2s 16d" },
    { id: 1526, title: "The Thing (Şey)", year: 1982, genre: "Korku", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Antarktika'da kılık değiştiren bir uzaylı yaratık.", rating: 8.2, duration: "1s 49d" },
    { id: 1527, title: "The Whale (Balina)", year: 2022, genre: "Dram", platform: "Prime", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Tek başına yaşayan bir adamın son bağ kurma çabası.", rating: 7.7, duration: "1s 57d" },
    { id: 1528, title: "Thor", year: 2011, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Asgard Prens'nin Dünya'daki sürgünü.", rating: 7.0, duration: "1s 55d" },
    { id: 1529, title: "Total Recall", year: 1990, genre: "Bilim Kurgu", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hafıza yerleştirme ve Mars'taki sırlar.", rating: 7.5, duration: "1s 53d" },
    { id: 1530, title: "Training Day", year: 2001, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yozlaşmış bir narkotik polisi ve yeni ortağı.", rating: 7.7, duration: "2s 2d" },
    { id: 1531, title: "Trainspotting", year: 1996, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Edinburgh'daki uyuşturucu bağımlısı gençlerin hayatı.", rating: 8.1, duration: "1s 34d" },
    { id: 1532, title: "Transformers", year: 2007, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dev robotların Dünya'ya inişi.", rating: 7.1, duration: "2s 24d" },
    { id: 1533, title: "Truva (Troy)", year: 2004, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Efsanevi Truva Savaşı ve Aşil.", rating: 7.3, duration: "2s 43d" },

    // --- GENEL KATALOG (U-Z) ---
    { id: 1600, title: "Unforgiven (Affedilmeyen)", year: 1992, genre: "Western", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Silahını asmış bir kovboyun son görevi.", rating: 8.2, duration: "2s 10d" },
    { id: 1601, title: "Yukarı Bak (Up)", year: 2009, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Eviyle gökyüzüne uçan yaşlı bir adamın macerası.", rating: 8.3, duration: "1s 36d" },
    { id: 1602, title: "Underworld (Karanlıklar Ülkesi)", year: 2003, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Vampirler ve Kurtadamlar arasındaki kadim savaş.", rating: 7.0, duration: "2s 1d" },
    { id: 1603, title: "V for Vendetta", year: 2005, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Distopik bir gelecekte maskeli bir devrimci.", rating: 8.2, duration: "2s 12d" },
    { id: 1604, title: "Vertigo", year: 1958, genre: "Gizem", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yükseklik korkusu olan bir dedektifin saplantısı.", rating: 8.3, duration: "2s 8d" },
    { id: 1605, title: "WALL-E", year: 2008, genre: "Animasyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dünya'yı temizleyen bir robotun uzay macerası.", rating: 8.4, duration: "1s 38d" },
    { id: 1606, title: "Watchmen", year: 2009, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Şehirde öldürülen bir kahramanın gizemi.", rating: 7.6, duration: "2s 42d" },
    { id: 1607, title: "Warrior (Savaşçı)", year: 2011, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Ringde karşı karşıya gelen iki sorunlu kardeş.", rating: 8.2, duration: "2s 20d" },
    { id: 1608, title: "War of the Worlds", year: 2005, genre: "Bilim Kurgu", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dünya'yı istila eden uzaylılara karşı kaçış.", rating: 6.5, duration: "1s 56d" },
    { id: 1609, title: "Wonder Woman", year: 2017, genre: "Aksiyon", platform: "Disney+", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Prenses Diana'nın dünyayı kurtarma serüveni.", rating: 7.4, duration: "2s 21d" },
    { id: 1610, title: "World War Z", year: 2013, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Hızla yayılan bir zombi salgını.", rating: 7.0, duration: "1s 56d" },
    { id: 1611, title: "Yol", year: 1982, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İzinli çıkan beş mahkumun acı dolu yolculuğu.", rating: 8.1, duration: "1s 54d" },
    { id: 1612, title: "Yazgı", year: 2001, genre: "Dram", platform: "Classic", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zeki Demirkubuz'dan Camus uyarlaması bir kayıtsızlık hikayesi.", rating: 7.7, duration: "1s 59d" },
    { id: 1613, title: "Yeraltı", year: 2012, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Muharrem'in içsel karanlığı ve kıskançlık çukuru.", rating: 7.2, duration: "1s 47d" },
    { id: 1614, title: "Zodiac", year: 2007, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gerçek bir seri katilin yarattığı dehşet ve araştırma.", rating: 7.7, duration: "2s 37d" },
    { id: 1615, title: "Zombieland", year: 2009, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zombilerin olduğu dünyada kurallar ve hayatta kalma.", rating: 7.6, duration: "1s 28d" },
    { id: 1616, title: "Zero Dark Thirty", year: 2012, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Bin Ladin'i yakalama operasyonunun perde arkası.", rating: 7.4, duration: "2s 37d" },

    // --- LEFSA DİZİLER (V7 - İkonik Seriler) ---
    { id: 2000, title: "Prison Break", year: 2005, genre: "Aksiyon", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/uS9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Haksız yere hapse giren abisini kurtarmak için dahi bir plan yapan Michael Scofield.", rating: 8.3, duration: "5 Sezon" },
    { id: 2001, title: "Game of Thrones", year: 2011, genre: "Fantastik", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/1RR3Stjs1Z9YmS9Xf9S9Xf9S9.jpg", description: "Yedi Krallık'ta taht kavgaları ve kuzeyden gelen büyük tehdit.", rating: 9.2, duration: "8 Sezon" },
    { id: 2002, title: "Sherlock", year: 2010, genre: "Polisiye", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Modern Londra'da efsanevi dedektif Sherlock Holmes ve Dr. Watson.", rating: 9.1, duration: "4 Sezon" },
    { id: 2003, title: "The Walking Dead", year: 2010, genre: "Korku", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/xf9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Zombi kıyameti sonrası hayatta kalmaya çalışan bir grubun mücadelesi.", rating: 8.1, duration: "11 Sezon" },
    { id: 2004, title: "Suits", year: 2011, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Diploması olmayan dahi Mike Ross ve efsanevi avukat Harvey Specter.", rating: 8.4, duration: "9 Sezon" },
    { id: 2005, title: "How I Met Your Mother", year: 2005, genre: "Komedi", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Ted Mosby'nin çocuklarına anneleriyle nasıl tanıştığını anlattığı efsanevi komedi.", rating: 8.3, duration: "9 Sezon" },
    { id: 2006, title: "The Office (US)", year: 2005, genre: "Komedi", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Dunder Mifflin kağıt şirketindeki ofis hayatının absürt ve komik halleri.", rating: 9.0, duration: "9 Sezon" },
    { id: 2007, title: "Supernatural", year: 2005, genre: "Fantastik", platform: "Prime", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Yaratık avlayan iki kardeş Sam ve Dean Winchester'ın yolculuğu.", rating: 8.4, duration: "15 Sezon" },
    { id: 2008, title: "The Last of Us", year: 2023, genre: "Dram", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/uS9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Mantarların istila ettiği bir dünyada Joel ve Ellie'nin umut yolculuğu.", rating: 8.8, duration: "1 Sezon" },
    { id: 2009, title: "Chernobyl", year: 2019, genre: "Tarih", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "1986 nükleer felaketinin ardındaki gerçekler ve insanlık dramı.", rating: 9.4, duration: "5 Bölüm" },
    { id: 2010, title: "Band of Brothers", year: 2001, genre: "Savaş", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "İkinci Dünya Savaşı'nda Easy Bölüğü'nün destansı hikayesi.", rating: 9.4, duration: "10 Bölüm" },
    { id: 2011, title: "Mr. Robot", year: 2015, genre: "Gerilim", platform: "Prime", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gündüz siber güvenlik mühendisi, gece hacker Elliot Alderson.", rating: 8.5, duration: "4 Sezon" },
    { id: 2012, title: "Dexter", year: 2006, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gündüz adli tıp uzmanı, gece seri katil avcısı Dexter Morgan.", rating: 8.6, duration: "9 Sezon" },
    { id: 2013, title: "Lost", year: 2004, genre: "Gizem", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Gizemli bir adaya düşen uçak kazazedelerinin hayatta kalma savaşı.", rating: 8.3, duration: "6 Sezon" },
    { id: 2014, title: "Succession", year: 2018, genre: "Dram", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Medya imparatorluğu sahibi Roy ailesinin iç çatışmaları.", rating: 8.9, duration: "4 Sezon" },
    { id: 2015, title: "The Bear", year: 2022, genre: "Dram", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Genç bir şefin sandviç dükkanını yönetme mücadelesi ve kaosu.", rating: 8.6, duration: "3 Sezon" },
    { id: 2016, title: "The Wire", year: 2002, genre: "Suç", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Baltimore sokaklarındaki uyuşturucu dünyasına gerçekçi bir bakış.", rating: 9.3, duration: "5 Sezon" },
    { id: 2017, title: "The Sopranos", year: 1999, genre: "Suç", platform: "Diğer", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Mafya lideri Tony Soprano'nun aile ve iş hayatındaki dengeleri.", rating: 9.2, duration: "6 Sezon" },
    { id: 2018, title: "Shogun", year: 2024, genre: "Tarih", platform: "Disney+", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "1600'ler Japonya'sında bir İngiliz denizcinin samuray dünyasındaki yükselişi.", rating: 8.7, duration: "1 Sezon" },
    { id: 2019, title: "Better Call Saul", year: 2015, genre: "Suç", platform: "Netflix", type: "Dizi", poster: "https://image.tmdb.org/t/p/w500/v9S9Xf9S9Xf9S9Xf9S9Xf9S9Xf9.jpg", description: "Saul Goodman'ın doğuşu ve Jimmy McGill'in dönüşümü.", rating: 9.0, duration: "6 Sezon" },

    // --- TURK SİNEMASI MEGAS (V9 - A-E) ---
    { id: 3000, title: "Ayla", year: 2017, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&q=80", description: "Kore Savaşı'nda Türk askerinin ve kurtardığı küçük kızın hikayesi.", rating: 8.4, duration: "2s 5d" },
    { id: 3001, title: "Ahlat Ağacı", year: 2018, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1513151239018-d457d00236a2?w=500&q=80", description: "Yazar olmak isteyen bir gencin memleketine dönüşü ve babasıyla ilişkisi.", rating: 8.1, duration: "3s 8d" },
    { id: 3002, title: "Aşk Tesadüfleri Sever", year: 2011, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=500&q=80", description: "Çocuklukları cùng geçen iki gencin yıllar sonra Ankara'da kesişen yolları.", rating: 7.3, duration: "1s 58d" },
    { id: 3003, title: "Ağır Roman", year: 1997, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&q=80", description: "Kolera Sokağı'nda geçen sert ve dokunaklı bir yaşam mücadelesi.", rating: 7.7, duration: "2s 1d" },
    { id: 3004, title: "Av Mevsimi", year: 2010, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?w=500&q=80", description: "Tecrübeli bir cinayet masası dedektifinin sürükleyici avı.", rating: 7.4, duration: "2s 20d" },
    { id: 3005, title: "Anayurt Oteli", year: 1987, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&q=80", description: "Bir otel katibinin içsel çöküşü ve yalnızlığının çarpıcı hikayesi.", rating: 7.8, duration: "1s 38d" },
    { id: 3006, title: "Arabesk", year: 1988, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1514525253344-f814d0729340?w=500&q=80", description: "Yeşilçam melodramlarını tiye alan absürt ve efsane bir komedi.", rating: 8.1, duration: "1s 27d" },
    { id: 3007, title: "Aile Arasında", year: 2017, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&q=80", description: "Fikret'in kendini bir anda Adanalı bir ailenin düğününde damat babası olarak bulması.", rating: 7.7, duration: "2s 4d" },
    { id: 3008, title: "A.R.O.G", year: 2008, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1461696114087-397271a7aedc?w=500&q=80", description: "Arif'in taş devrine gönderilmesi ve oradaki teknolojik devrimi.", rating: 7.4, duration: "2s 7d" },
    { id: 3009, title: "Arif V 216", year: 2018, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&q=80", description: "Robot 216'nın insan olma hayaliyle Arif'le birlikte 70'lere yolculuğu.", rating: 7.1, duration: "2s 6d" },
    { id: 3010, title: "Babam ve Oğlum", year: 2005, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1498677231914-50deb6ba4216?w=500&q=80", description: "Kuşak çatışması ve ailenin iyileştirici gücü üzerine bir başyapıt.", rating: 8.7, duration: "1s 52d" },
    { id: 3011, title: "Bir Zamanlar Anadolu’da", year: 2011, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80", description: "Bir savcı ve bir doktorun bozkırın ortasındaki ceset arama yolculuğu.", rating: 7.8, duration: "2s 37d" },
    { id: 3012, title: "Bana Masal Anlatma", year: 2015, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "Suriçi mahallesinde geçen samimi ve masalsı bir aşk hikayesi.", rating: 7.3, duration: "1s 43d" },
    { id: 3013, title: "Bal", year: 2010, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1464347744102-11db6282f854?w=500&q=80", description: "Bir çocuğun babasının ormana gidişinden sonraki içsel yolculuğu.", rating: 7.2, duration: "1s 43d" },
    { id: 3014, title: "Canım Kardeşim", year: 1973, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&q=80", description: "Kardeş sevgisi üzerine Türk sinemasının en hüzünlü ve unutulmaz yapımlarından.", rating: 8.7, duration: "1s 32d" },
    { id: 3015, title: "Cici", year: 2022, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&q=80", description: "Geçmişin travmalarıyla yüzleşen bir ailenin hikayesi.", rating: 7.0, duration: "2s 31d" },
    { id: 3016, title: "Dağ II", year: 2016, genre: "Aksiyon", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80", description: "Bir özel kuvvetler timinin sınır ötesindeki destansı mücadelesi.", rating: 8.6, duration: "2s 15d" },
    { id: 3017, title: "Düğün Dernek", year: 2013, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&q=80", description: "Efsane dörtlünün oğluna düğün yapma çabasındaki komik olaylar.", rating: 7.0, duration: "1s 46d" },
    { id: 3018, title: "Eşkıya", year: 1996, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&q=80", description: "Hapisten çıkan bir eşkıyanın İstanbul'daki hesaplaşması ve aşkı.", rating: 8.2, duration: "2s 8d" },
    { id: 3019, title: "Eyyvah Eyvah", year: 2010, genre: "Komedi", platform: "Disney+", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "Hüseyin Badem'in klarnetiyle ve Firuzan'la olan maceraları.", rating: 7.0, duration: "1s 39d" },

    // --- TURK SİNEMASI MEGAS (V9 - F-J) ---
    { id: 3020, title: "Fakat Müzeyyen Bu Derin Bir Tutku", year: 2014, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=500&q=80", description: "Yazmaya çalışan bir adamın gizemli Müzeyyen ile olan tutkulu ilişkisi.", rating: 6.6, duration: "1s 46d" },
    { id: 3021, title: "Fahriye Abla", year: 1984, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80", description: "Mahallenin güzel ve özgür ruhlu kadını Fahriye Abla'nın hikayesi.", rating: 7.2, duration: "1s 35d" },
    { id: 3022, title: "Filler ve Çimen", year: 2000, genre: "Suç", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1461696114087-397271a7aedc?w=500&q=80", description: "Siyasi entrikalar ve devlet içindeki karmaşık ilişkiler üzerine sert bir dram.", rating: 7.6, duration: "1s 54d" },
    { id: 3023, title: "G.O.R.A.", year: 2004, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500&q=80", description: "Halı tüccarı Arif'in uzaylılar tarafından kaçırılması ve Galaktik mücadelesi.", rating: 8.0, duration: "2s 7d" },
    { id: 3024, title: "Güneşi Gördüm", year: 2009, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80", description: "Zorunlu göç ve parçalanan hayatlar üzerine trajik bir aile hikayesi.", rating: 6.5, duration: "2s 0d" },
    { id: 3025, title: "Gemide", year: 1998, genre: "Suç", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1514467409139-e7456d9fc916?w=500&q=80", description: "Kaptanın ve mürettebatın bir gemi içindeki gerilimli ve karanlık gecesi.", rating: 7.9, duration: "1s 17d" },
    { id: 3026, title: "Gönül Yarası", year: 2005, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=500&q=80", description: "Emekli bir öğretmen ile kader mahkumu bir kadının yollarının kesişmesi.", rating: 7.8, duration: "2s 18d" },
    { id: 3027, title: "Gülen Gözler", year: 1977, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1498677231914-50deb6ba4216?w=500&q=80", description: "Beş kızını evlendirmeye çalışan Yaşar Usta ve ailesinin sıcak hikayesi.", rating: 8.5, duration: "1s 24d" },
    { id: 3028, title: "Hababam Sınıfı", year: 1975, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1454165833222-d2938f83f547?w=500&q=80", description: "Özel Çamlıca Lisesi'nin haylaz öğrencilerinin efsanevi maceraları.", rating: 9.2, duration: "1s 27d" },
    { id: 3029, title: "Hükümet Kadın", year: 2013, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "Midyat'ın ilk kadın belediye başkanının gerçek hayat hikayesinden esinlenilmiştir.", rating: 6.6, duration: "1s 55d" },
    { id: 3030, title: "Hacivat Karagöz Neden Öldürüldü?", year: 2006, genre: "Tarih", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=500&q=80", description: "Osmanlı'nın kuruluş döneminde iki efsane figürün trajikomik sonu.", rating: 7.5, duration: "2s 15d" },
    { id: 3031, title: "Hokkabaz", year: 2006, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1514525253344-f814d0729340?w=500&q=80", description: "Başarısız bir sihirbazın ve babasının yolculuk maceraları.", rating: 7.5, duration: "2s 2d" },
    { id: 3032, title: "İftarlık Gazoz", year: 2016, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "1970'lerde Ege'de bir çocuk ve gazoz ustasının samimi hikayesi.", rating: 7.3, duration: "1s 55d" },
    { id: 3033, title: "İtirazım Var", year: 2014, genre: "Suç", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?w=500&q=80", description: "Cami içinde işlenen bir cinayeti çözmeye çalışan sıra dışı bir imam.", rating: 7.8, duration: "1s 48d" },
    { id: 3034, title: "İncir Reçeli", year: 2011, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=500&q=80", description: "Melankolik bir yazar ile ölüme giden bir kadının hüzünlü aşkı.", rating: 6.5, duration: "1s 35d" },
    { id: 3035, title: "Issız Adam", year: 2008, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1481137305121-789f21307b22?w=500&q=80", description: "Yalnızlığı yaşam biçimi haline getirmiş bir şefin tesadüfi aşkı.", rating: 6.8, duration: "1s 53d" },
    { id: 3036, title: "İçerde", year: 2016, genre: "Suç", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?w=500&q=80", description: "Birbirinden habersiz iki kardeşin polis ve mafya arasındaki amansız mücadelesi.", rating: 8.8, duration: "39 Bölüm" },
    { id: 3037, title: "İstanbullu Gelin", year: 2017, genre: "Dram", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=500&q=80", description: "Bursalı köklü bir aileye gelin gelen modern genç bir kadının dramı.", rating: 7.0, duration: "3 Sezon" },
    { id: 3038, title: "Jet Sosyete", year: 2018, genre: "Komedi", platform: "Netflix", type: "Dizi", poster: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&q=80", description: "Orta halli bir ailenin bir anda jet sosyete dünyasına adım atması.", rating: 5.6, duration: "3 Sezon" },
    { id: 3039, title: "Japon İşi", year: 1987, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1485090916855-2c2121175bf2?w=500&q=80", description: "Sevdiği kadının robotunu yaptıran bir adamın maceraları.", rating: 6.9, duration: "1s 28d" },

    // --- TURK SİNEMASI MEGAS (V9 - K-O) ---
    { id: 3040, title: "Kış Uykusu", year: 2014, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1513151239018-d457d00236a2?w=500&q=80", description: "Emekli bir oyuncunun Kapadokya'daki otelinde geçen içsel ve toplumsal çatışmaları.", rating: 8.1, duration: "3s 16d" },
    { id: 3041, title: "Kaybedenler Kulübü", year: 2011, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1514525253344-f814d0729340?w=500&q=80", description: "90'ların efsanevi radyo programı ve iki dostun hikayesi.", rating: 7.6, duration: "1s 50d" },
    { id: 3042, title: "Kelebekler", year: 2018, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "Yıllardır görüşmeyen üç kardeşin babalarının vasiyeti üzerine köylerinde buluşması.", rating: 7.4, duration: "1s 57d" },
    { id: 3043, title: "Kurtlar Vadisi", year: 2003, genre: "Aksiyon", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?w=500&q=80", description: "Türkiye'nin karanlık dehlizlerinde geçen derin devlet ve mafya hesaplaşması.", rating: 9.0, duration: "97 Bölüm" },
    { id: 3044, title: "Kuzey Güney", year: 2011, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&q=80", description: "Zıt karakterli iki kardeşin hayat mücadelesi ve aşkları.", rating: 8.2, duration: "2 Sezon" },
    { id: 3045, title: "Karakomik Filmler", year: 2019, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&q=80", description: "Cem Yılmaz'ın iki farklı hikayeyi tek bir filmde anlattığı deneysel yapım.", rating: 6.5, duration: "2s 4d" },
    { id: 3046, title: "Kelebeğin Rüyası", year: 2013, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=500&q=80", description: "İkinci Dünya Savaşı döneminde veremle mücadele eden iki genç şairin hikayesi.", rating: 7.7, duration: "2s 18d" },
    { id: 3047, title: "Limonata", year: 2015, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "Balkanlar'dan İstanbul'a uzanan trajikomik bir yol hikayesi.", rating: 7.4, duration: "1s 45d" },
    { id: 3048, title: "Leyla ile Mecnun", year: 2011, genre: "Komedi", platform: "Disney+", type: "Dizi", poster: "https://images.unsplash.com/photo-1514525253344-f814d0729340?w=500&q=80", description: "Absürt komedi türünün Türk televizyonlarındaki zirvesi.", rating: 9.1, duration: "3 Sezon" },
    { id: 3049, title: "Musallat", year: 2007, genre: "Korku", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500&q=80", description: "Köyde geçen karanlık ve doğaüstü olayların ürpertici hikayesi.", rating: 6.1, duration: "1s 35d" },
    { id: 3050, title: "Mucize", year: 2015, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "Bir öğretmenin Doğu'da bir köye tayini ve oradaki mucizevi değişim.", rating: 7.6, duration: "2s 16d" },
    { id: 3051, title: "Muhsin Bey", year: 1987, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80", description: "Klasik bir İstanbul beyefendisi ile şöhret peşindeki gencin hikayesi.", rating: 8.5, duration: "1s 45d" },
    { id: 3052, title: "Muhteşem Yüzyıl", year: 2011, genre: "Tarih", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=500&q=80", description: "Osmanlı İmparatorluğu'nun en parlak döneminde Kanuni Sultan Süleyman dönemi.", rating: 6.8, duration: "4 Sezon" },
    { id: 3053, title: "Müslüm", year: 2018, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&q=80", description: "Arabesk müziğin efsane ismi Müslüm Gürses'in hayat hikayesi.", rating: 7.7, duration: "2s 16d" },
    { id: 3054, title: "Nefes: Vatan Sağolsun", year: 2009, genre: "Aksiyon", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80", description: "Bir sınır karakolundaki askerlerin gerçekçi ve sarsıcı öyküsü.", rating: 8.0, duration: "2s 8d" },
    { id: 3055, title: "Neredesin Firuze", year: 2004, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1514525253344-f814d0729340?w=500&q=80", description: "Unkapanı dünyasına renkli ve mizahi bir bakış.", rating: 7.7, duration: "2s 8d" },
    { id: 3056, title: "Neşeli Günler", year: 1978, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1498677231914-50deb6ba4216?w=500&q=80", description: "Turşu kavgası yüzünden ayrılan bir ailenin yıllar sonra birleşmesi.", rating: 8.7, duration: "1s 31d" },
    { id: 3057, title: "Organize İşler", year: 2005, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&q=80", description: "İstanbul'un karmaşasında geçen bir dolandırıcılık ve mafya parodisi.", rating: 7.4, duration: "1s 54d" },
    { id: 3058, title: "Ölümlü Dünya", year: 2018, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "Uluslararası bir organizasyon için çalışan sıra dışı bir ailenin hikayesi.", rating: 7.7, duration: "1s 47d" },
    { id: 3059, title: "Öyle Bir Geçer Zaman Ki", year: 2010, genre: "Dram", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=500&q=80", description: "1960'lı yıllardan başlayarak bir ailenin dağılışı ve dramı.", rating: 7.0, duration: "3 Sezon" },

    // --- TURK SİNEMASI MEGAS (V9 - P-T) ---
    { id: 3060, title: "Pek Yakında", year: 2014, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&q=80", description: "Eski bir figüranın karısını geri kazanmak için film çekme macerası.", rating: 7.3, duration: "2s 16d" },
    { id: 3061, title: "Pardon", year: 2005, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1514525253344-f814d0729340?w=500&q=80", description: "Suçsuz yere hapse giren üç arkadaşın trajikomik adalet mücadelesi.", rating: 8.2, duration: "1s 34d" },
    { id: 3062, title: "Poyraz Karayel", year: 2015, genre: "Suç", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?w=500&q=80", description: "Bir polis memurunun mafya dünyasına sızması ve imkansız aşkı.", rating: 8.7, duration: "3 Sezon" },
    { id: 3063, title: "Pera Palas'ta Gece Yarısı", year: 2022, genre: "Tarih", platform: "Netflix", type: "Dizi", poster: "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=500&q=80", description: "Tarihi bir otelde geçen gizemli bir zaman yolculuğu hikayesi.", rating: 7.0, duration: "2 Sezon" },

    { id: 3065, title: "Selvi Boylum Al Yazmalım", year: 1977, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=500&q=80", description: "Sevgi mi, emek mi? Türk sinemasının en büyük aşk ve seçim hikayesi.", rating: 8.6, duration: "1s 30d" },
    { id: 3066, title: "Süt Kardeşler", year: 1976, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1498677231914-50deb6ba4216?w=500&q=80", description: "Gulyabani efsanesiyle süslenmiş muazzam bir komedi klasiği.", rating: 8.9, duration: "1s 20d" },
    { id: 3067, title: "Sivas", year: 2014, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80", description: "Küçük bir çocuk ve bir dövüş köpeği arasındaki dokunaklı bağ.", rating: 7.1, duration: "1s 37d" },
    { id: 3068, title: "Şahsiyet", year: 2018, genre: "Suç", platform: "Disney+", type: "Dizi", poster: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?w=500&q=80", description: "Alzheimer teşhisi konan bir adamın seri katile dönüşme hikayesi.", rating: 9.1, duration: "2 Sezon" },
    { id: 3069, title: "Söz", year: 2017, genre: "Aksiyon", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80", description: "Özel bir timin vatan uğruna verdiği nefes kesen mücadele.", rating: 7.0, duration: "3 Sezon" },
    { id: 3070, title: "Şabanoğlu Şaban", year: 1977, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1485090916855-2c2121175bf2?w=500&q=80", description: "İki sakar arkadaşın bir elmas peşindeki komik serüveni.", rating: 9.0, duration: "1s 33d" },
    { id: 3071, title: "Takva", year: 2006, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=500&q=80", description: "İnanç ve modern dünya arasındaki derin sancıları anlatan cesur bir yapım.", rating: 7.5, duration: "1s 30d" },
    { id: 3072, title: "Tosun Paşa", year: 1976, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "Tellioğulları ve Seferoğulları arasındaki meşhur Yeşil Vadi mücadelesi.", rating: 9.0, duration: "1s 30d" },
    { id: 3073, title: "Turist Ömer", year: 1964, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1514525253344-f814d0729340?w=500&q=80", description: "Selam çakışı ve kendine şahsına münhasır tavırlarıyla bir fenomen.", rating: 7.2, duration: "1s 21d" },
    { id: 3074, title: "Terzi", year: 2023, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=500&q=80", description: "Genç ve yetenekli bir terzinin geçmişinden gelen büyük bir sırla imtihanı.", rating: 6.2, duration: "3 Sezon" },
    { id: 3075, title: "Teşkilat", year: 2021, genre: "Aksiyon", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80", description: "İstihbarat teşkilatının gizli kahramanlarını anlatan sürükleyici bir yapım.", rating: 7.0, duration: "4 Sezon" },

    // --- TURK SİNEMASI MEGAS (V9 - U-Z) ---
    { id: 3076, title: "Uzak", year: 2002, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1513151239018-d457d00236a2?w=500&q=80", description: "İki uzak akrabanın İstanbul'daki sessiz ve mesafeli yaşamları.", rating: 7.7, duration: "1s 50d" },
    { id: 3077, title: "Uçurtmayı Vurmasınlar", year: 1989, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&q=80", description: "Hapishanede büyüyen küçük Barış'ın dünyayı anlamlandırma çabası.", rating: 8.3, duration: "1s 40d" },
    { id: 3078, title: "Ulan İstanbul", year: 2014, genre: "Komedi", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&q=80", description: "Dolandırıcılık yaparak adalet arayan bir çetenin eğlenceli hikayesi.", rating: 7.0, duration: "39 Bölüm" },
    { id: 3079, title: "Vizontele", year: 2001, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "Televizyonun Anadolu köylerinden birine ilk kez gelmesiyle yaşananlar.", rating: 8.0, duration: "1s 50d" },
    { id: 3080, title: "Vavien", year: 2009, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1514525253344-f814d0729340?w=500&q=80", description: "Küçük bir kasabada geçen kara mizah türünde bir hayat hikayesi.", rating: 7.5, duration: "1s 40d" },
    { id: 3081, title: "Vatanım Sensin", year: 2016, genre: "Tarih", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=500&q=80", description: "Milli Mücadele yıllarında bir ailenin ve bir milletin uyanışı.", rating: 8.2, duration: "2 Sezon" },
    { id: 3082, title: "Yol", year: 1982, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80", description: "Hapisten çıkan beş mahkumun bayram iznindeki amansız yolculukları.", rating: 8.1, duration: "1s 54d" },
    { id: 3083, title: "Yedinci Koğuştaki Mucize", year: 2019, genre: "Dram", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&q=80", description: "Zihinsel özürlü bir babanın haksız yere hapse girmesi ve kızıyla olan bağı.", rating: 8.2, duration: "2s 12d" },
    { id: 3084, title: "Yargı", year: 2021, genre: "Suç", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?w=500&q=80", description: "Bir avukat ve bir savcının gizemli bir cinayet vakasında kesişen yolları.", rating: 8.5, duration: "3 Sezon" },
    { id: 3085, title: "Yahşi Batı", year: 2010, genre: "Komedi", platform: "Netflix", type: "Film", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", description: "Vahşi Batı'da Osmanlı elçilerinin eğlenceli ve aksiyon dolu maceraları.", rating: 7.4, duration: "1s 52d" },
    { id: 3086, title: "Züğürt Ağa", year: 1985, genre: "Dram", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80", description: "Feodalitenin çöküşüyle birlikte İstanbul'a göç eden bir ağanın trajikomik hikayesi.", rating: 8.7, duration: "1s 41d" },
    { id: 3087, title: "Zeytin Ağacı", year: 2022, genre: "Dram", platform: "Netflix", type: "Dizi", poster: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=500&q=80", description: "Aykırı bir tedavi yönteminin peşinden Ayvalık'a giden üç arkadaşın hikayesi.", rating: 6.3, duration: "2 Sezon" },
    { id: 3088, title: "Zübük", year: 1980, genre: "Komedi", platform: "Diğer", type: "Film", poster: "https://images.unsplash.com/photo-1514525253344-f814d0729340?w=500&q=80", description: "Siyasi bir hiciv şaheseri; çıkarcı ve kurnaz bir politikacının yükselişi.", rating: 8.4, duration: "1s 32d" },
    { id: 3089, title: "Zümrüdüanka", year: 2020, genre: "Dram", platform: "Diğer", type: "Dizi", poster: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=500&q=80", description: "İmkansız bir aşkın ve entrikaların gölgesinde geçen bir Anadolu masalı.", rating: 5.8, duration: "2 Sezon" }
];

// Feature State
let movieOfTheDay = null;

// State
let myRatings = JSON.parse(localStorage.getItem('fpsRatings')) || [];
let watchlist = JSON.parse(localStorage.getItem('fpsWatchlist')) || [];
let watchedList = JSON.parse(localStorage.getItem('fpsWatched')) || [];
let userAddedMovies = JSON.parse(localStorage.getItem('fpsUserMovies')) || [];

// DOM Elements
const discoverGrid = document.getElementById('discoverGrid');
const watchedGrid = document.getElementById('watchedGrid');
const ratingsGrid = document.getElementById('ratingsGrid');
const watchlistGrid = document.getElementById('watchlistGrid');
const movieModal = document.getElementById('movieModal');
const modalBody = document.getElementById('modalBody');
const navItems = document.querySelectorAll('aside nav li');
const sections = document.querySelectorAll('.content-section');

// Auth State
let registeredUsers = JSON.parse(localStorage.getItem('fpsUsers')) || [];
let currentUser = JSON.parse(localStorage.getItem('fpsUser')) || null;

window.switchAuthView = (view) => {
    document.getElementById('loginView').style.display = view === 'login' ? 'block' : 'none';
    document.getElementById('registerView').style.display = view === 'register' ? 'block' : 'none';
    document.getElementById('forgotView').style.display = view === 'forgot' ? 'block' : 'none';
};

window.handleRegister = () => {
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    const recoveryKey = document.getElementById('regRecoveryKey').value.trim();

    if (!username || !password || !recoveryKey) {
        return alert("Lütfen tüm alanları doldurun!");
    }

    if (registeredUsers.find(u => u.username === username)) {
        return alert("bu kullanıcı adı zaten alınmış!");
    }

    const newUser = {
        username,
        password,
        recoveryKey,
        rank: "Film Eleştirmeni",
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
    };

    registeredUsers.push(newUser);
    localStorage.setItem('fpsUsers', JSON.stringify(registeredUsers));
    alert("Kayıt başarılı! Şimdi giriş yapabilirsiniz.");
    switchAuthView('login');
};

window.handleLogin = () => {
    const username = document.getElementById('usernameInput').value.trim();
    const password = document.getElementById('passwordInput').value.trim();
    const rememberMe = document.getElementById('rememberMe').checked;

    const user = registeredUsers.find(u => u.username === username && u.password === password);

    if (user) {
        currentUser = {
            name: user.username,
            rank: user.rank,
            avatar: user.avatar
        };

        // Persist logic
        if (rememberMe) {
            localStorage.setItem('fpsUser', JSON.stringify(currentUser));
        } else {
            sessionStorage.setItem('fpsUser', JSON.stringify(currentUser));
        }

        document.getElementById('authOverlay').style.display = 'none';
        updateProfileUI();
        alert(`Hoş geldin, ${user.username}!`);
    } else {
        alert("Hatalı kullanıcı adı veya şifre!");
    }
};

function updateProfileUI() {
    if (currentUser) {
        const nameEl = document.getElementById('profileName');
        const rankEl = document.getElementById('profileRank');
        const avatarEl = document.getElementById('userAvatar');

        if (nameEl) nameEl.innerText = currentUser.name;
        if (rankEl) rankEl.innerText = currentUser.rank;
        if (avatarEl) {
            avatarEl.src = currentUser.avatar;
            avatarEl.style.cursor = 'pointer';
            avatarEl.title = 'Profil Düzenle';
            avatarEl.onclick = () => window.openEditProfileModal();
        }
    }
}

function checkAuth() {
    // Check both local and session storage
    const storedUser = localStorage.getItem('fpsUser') || sessionStorage.getItem('fpsUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        document.getElementById('authOverlay').style.display = 'none';
        updateProfileUI();
    } else {
        document.getElementById('authOverlay').style.display = 'flex';
        switchAuthView('login');
    }
}

window.handleResetPassword = () => {
    const username = document.getElementById('forgotUsername').value.trim();
    const recoveryKey = document.getElementById('forgotRecoveryKey').value.trim();
    const newPass = document.getElementById('newPassword').value.trim();

    if (!username || !recoveryKey || !newPass) {
        return alert("Lütfen tüm alanları doldurun!");
    }

    const userIndex = registeredUsers.findIndex(u => u.username === username && u.recoveryKey === recoveryKey);

    if (userIndex > -1) {
        registeredUsers[userIndex].password = newPass;
        localStorage.setItem('fpsUsers', JSON.stringify(registeredUsers));
        alert("Şifreniz başarıyla güncellendi! Yeni şifrenizle giriş yapabilirsiniz.");
        switchAuthView('login');
    } else {
        alert("Kullanıcı adı veya kurtarma anahtarı hatalı!");
    }
};

window.logout = () => {
    localStorage.removeItem('fpsUser');
    sessionStorage.removeItem('fpsUser');
    currentUser = null;
    document.getElementById('authOverlay').style.display = 'flex';
    switchAuthView('login');
    document.getElementById('usernameInput').value = '';
    document.getElementById('passwordInput').value = '';
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    setMovieOfTheDay();
    updateUI();
    setupEventListeners();
});

function setMovieOfTheDay() {
    const allAvailableMovies = [...movies, ...userAddedMovies];
    movieOfTheDay = allAvailableMovies[Math.floor(Math.random() * allAvailableMovies.length)];
}

window.refreshMovieOfTheDay = () => {
    setMovieOfTheDay();
    renderMovieOfTheDay();
};

window.openSurpriseMovie = () => {
    const allAvailableMovies = [...movies, ...userAddedMovies];
    const surprise = allAvailableMovies[Math.floor(Math.random() * allAvailableMovies.length)];
    openMovieModal(surprise);
};

// Render Movies
function renderMovies(movieList, grid) {
    if (!grid) return;
    grid.innerHTML = '';
    if (!movieList || !Array.isArray(movieList)) return;

    movieList.forEach(movie => {
        if (!movie || !movie.id) return;
        const myRating = myRatings.find(r => r.id === movie.id);
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            ${myRating ? `<div class="rating-badge"><i class="fas fa-star"></i> ${myRating.myScore}</div>` : ''}
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <div class="movie-meta">
                    <span class="meta-year">${movie.year}</span>
                    <span class="meta-genre">${movie.genre}</span>
                </div>
                <p class="movie-peek">${(movie.description || '').substring(0, 80)}...</p>
            </div>
        `;
        card.onclick = () => openMovieModal(movie);
        grid.appendChild(card);
    });
}

// Modal Logic
function openMovieModal(movie) {
    const isRated = myRatings.find(r => r.id === movie.id);
    const inWatchlist = watchlist.find(id => id === movie.id);
    const inWatched = watchedList.find(id => id === movie.id);

    modalBody.innerHTML = `
        <div class="modal-text-layout">
            <div class="modal-info">
                <div class="modal-header-flex">
                    <h2>${movie.title} (${movie.year})</h2>
                    <span class="tag rating-main"><i class="fas fa-star"></i> IMDB: ${movie.rating}</span>
                </div>
                <div class="modal-tags">
                    <span class="tag genre-tag">${movie.genre}</span>
                    <span class="tag duration-tag">${movie.duration}</span>
                    ${movie.platform ? `<span class="tag platform">${movie.platform}</span>` : ''}
                </div>
                
                <div class="summary-section">
                    <h3>Film Özeti</h3>
                    <p class="description-full">${movie.description}</p>
                </div>
                
                <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(movie.title + ' Fragman')}" 
                   target="_blank" class="btn-trailer-wide">
                    <i class="fab fa-youtube"></i> Fragman İzle
                </a>
                
                <div class="modal-actions-grid-flat">
                    <div class="rating-input-flat">
                        <h4>Senin Puanın:</h4>
                        <div class="stars-large">
                            ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(s => `
                                <i class="fa-star ${isRated && isRated.myScore >= s ? 'fas' : 'far'}" 
                                   data-score="${s}" onclick="rateMovie(${movie.id}, ${s})"></i>
                            `).join('')}
                        </div>
                        ${isRated ? `<p class="rating-note" onclick="rateMovie(${movie.id}, 0)">Puanı Kaldır</p>` : ''}
                    </div>
                    <div class="toggle-buttons-flat">
                        <button class="btn-action-flat ${inWatched ? 'active' : ''}" onclick="toggleWatched(${movie.id})">
                            <i class="fas ${inWatched ? 'fa-check-circle' : 'fa-circle'}"></i> 
                            ${inWatched ? 'İzledim' : 'İzlemedim'}
                        </button>
                        <button class="btn-action-flat ${inWatchlist ? 'active' : ''}" onclick="toggleWatchlist(${movie.id})">
                            <i class="fas ${inWatchlist ? 'fa-bookmark' : 'far fa-bookmark'}"></i> 
                            ${inWatchlist ? 'İzleme Listesi' : 'Listeye Ekle'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    movieModal.style.display = 'block';
}

// Core Functions
window.rateMovie = (movieId, score) => {
    const allAvailableMovies = [...movies, ...userAddedMovies];
    const movie = allAvailableMovies.find(m => m.id === movieId);
    if (!movie) return;

    const index = myRatings.findIndex(r => r.id === movieId);
    if (score === 0) {
        // Remove rating
        if (index > -1) myRatings.splice(index, 1);
    } else {
        // Add or update rating
        if (index > -1) {
            myRatings[index].myScore = score;
        } else {
            myRatings.push({ ...movie, myScore: score });
        }
        // Auto-mark as watched if rated
        if (!watchedList.includes(movieId)) {
            watchedList.push(movieId);
            localStorage.setItem('fpsWatched', JSON.stringify(watchedList));
        }
    }
    localStorage.setItem('fpsRatings', JSON.stringify(myRatings));
    updateUI();

    // RE-RENDER MODAL IN REAL-TIME
    openMovieModal(movie);
};

window.openEditProfileModal = () => {
    // Determine existing parameters from current avatar URL if possible, otherwise use defaults
    let currentUrl = currentUser.avatar;
    // Extract query string from URL, handle cases where there's no query or it's just a base URL
    const queryString = currentUrl.includes('?') ? currentUrl.split('?')[1] : '';
    const urlParams = new URLSearchParams(queryString);

    const avatarOptions = {
        gender: urlParams.get('gender') || 'male',
        top: urlParams.get('top') || 'shortFlat',
        topColor: urlParams.get('hairColor') || '2c1b18',
        accessories: urlParams.get('accessories') || 'none',
        clothes: urlParams.get('clothing') || 'blazerAndShirt',
        clothColor: urlParams.get('clothesColor') || '3c4d5c',
        eyes: urlParams.get('eyes') || 'default',
        eyebrows: urlParams.get('eyebrows') || 'default',
        mouth: urlParams.get('mouth') || 'default',
        skin: urlParams.get('skinColor') || 'fbe5d1',
        facialHair: urlParams.get('facialHair') || 'none',
        facialHairColor: urlParams.get('facialHairColor') || '2c1b18'
    };

    modalBody.innerHTML = `
        <div class="edit-profile-container">
            <div class="avatar-preview-side">
                <div class="preview-card">
                    <img id="avatarPreviewImg" src="${currentUrl}" alt="Avatar Preview">
                </div>
                <h2>Profili Düzenle</h2>
                <p class="user-handle">@${currentUser.name}</p>
            </div>
            
            <div class="avatar-options-grid">
                <div class="option-group">
                    <label>Cinsiyet</label>
                    <select id="attr-gender" onchange="updateHairOptions(); updateAvatarPreview();">
                        <option value="male">Erkek</option>
                        <option value="female">Kadın</option>
                    </select>
                </div>
                <div class="option-group">
                    <label>Saç Stili</label>
                    <select id="attr-top" onchange="updateAvatarPreview()">
                        <!-- Options will be populated by JS -->
                    </select>
                </div>
                <div class="option-group" id="facialHairGroup">
                    <label>Sakal/Bıyık</label>
                    <select id="attr-facialHair" onchange="updateAvatarPreview()">
                        <option value="none">Yok</option>
                        <option value="beardLight">Hafif Sakal</option>
                        <option value="beardMajestic">Görkemli Sakal</option>
                        <option value="beardMedium">Orta Sakal</option>
                        <option value="moustacheFancy">Süslü Bıyık</option>
                        <option value="moustacheMagnum">Magnum Bıyık</option>
                    </select>
                </div>
                <div class="option-group" id="facialHairColorGroup">
                    <label>Sakal/Bıyık Rengi</label>
                    <input type="color" id="attr-facialHairColor" value="#${avatarOptions.facialHairColor}" oninput="updateAvatarPreview()">
                </div>
                <div class="option-group">
                    <label>Aksesuar</label>
                    <select id="attr-accessories" onchange="updateAvatarPreview()">
                        <option value="none">Yok</option>
                        <option value="eyepatch">Göz Bandı</option>
                        <option value="kurt">Kurt Gözlüğü</option>
                        <option value="prescription01">Gözlük 1</option>
                        <option value="prescription02">Gözlük 2</option>
                        <option value="round">Yuvarlak Gözlük</option>
                        <option value="sunglasses">Güneş Gözlüğü</option>
                        <option value="wayfarer">Wayfarer</option>
                    </select>
                </div>
                <div class="option-group">
                    <label>Saç Rengi</label>
                    <input type="color" id="attr-topColor" value="#${avatarOptions.topColor}" oninput="updateAvatarPreview()">
                </div>
                <div class="option-group">
                    <label>Kıyafet</label>
                    <select id="attr-clothing" onchange="updateAvatarPreview()">
                        <option value="blazerAndShirt">Blazer & Gömlek</option>
                        <option value="blazerAndSweater">Blazer & Kazak</option>
                        <option value="collarAndSweater">Yaka & Kazak</option>
                        <option value="graphicShirt">Baskılı Tişört</option>
                        <option value="hoodie">Hoodie</option>
                        <option value="overall">Tulum</option>
                        <option value="shirtCrewNeck">Bisiklet Yaka</option>
                        <option value="shirtScoopNeck">U Yaka</option>
                        <option value="shirtVNeck">V Yaka</option>
                    </select>
                </div>
                <div class="option-group">
                    <label>Kıyafet Rengi</label>
                    <input type="color" id="attr-clothingColor" value="#${avatarOptions.clothColor}" oninput="updateAvatarPreview()">
                </div>
                <div class="option-group">
                    <label>Gözler</label>
                    <select id="attr-eyes" onchange="updateAvatarPreview()">
                        <option value="default">Normal</option>
                        <option value="closed">Kapalı</option>
                        <option value="cry">Ağlayan</option>
                        <option value="eyeRoll">Göz Devirme</option>
                        <option value="happy">Mutlu</option>
                        <option value="hearts">Kalpli</option>
                        <option value="side">Yana Bakan</option>
                        <option value="squint">Kısık</option>
                        <option value="surprised">Şaşkın</option>
                        <option value="wink">Göz Kırpma</option>
                    </select>
                </div>
                <div class="option-group">
                    <label>Kaşlar</label>
                    <select id="attr-eyebrows" onchange="updateAvatarPreview()">
                        <option value="default">Normal</option>
                        <option value="angry">Sinirli</option>
                        <option value="flatNatural">Düz</option>
                        <option value="raisedExcited">Kalkık</option>
                        <option value="sadConcerned">Üzgün</option>
                        <option value="unibrowNatural">Bitişik</option>
                        <option value="upDown">Yukarda</option>
                    </select>
                </div>
                <div class="option-group">
                    <label>Ağız</label>
                    <select id="attr-mouth" onchange="updateAvatarPreview()">
                        <option value="default">Normal</option>
                        <option value="eating">Yemek Yiyen</option>
                        <option value="grimace">Somurtkan</option>
                        <option value="sad">Üzgün</option>
                        <option value="smile">Gülümseme</option>
                        <option value="tongue">Dil Çıkarma</option>
                        <option value="twinkle">Pırıltı</option>
                        <option value="serious">Ciddi</option>
                    </select>
                </div>
                <div class="option-group">
                    <label>Ten Rengi</label>
                    <select id="attr-skinColor" onchange="updateAvatarPreview()">
                        <option value="fbe5d1">Açık</option>
                        <option value="ffdbac">Normal</option>
                        <option value="f1c27d">Buğday</option>
                        <option value="e0ac69">Esmer</option>
                        <option value="8d5524">Koyu</option>
                    </select>
                </div>
            </div>
            
            <div class="edit-actions">
                <button class="btn-primary btn-full" onclick="updateProfile()">Değişiklikleri Kaydet</button>
                <button class="btn-secondary btn-full" onclick="closeModal()">Vazgeç</button>
            </div>
        </div>
    `;

    // Set current values to selections
    document.getElementById('attr-gender').value = avatarOptions.gender;
    window.updateHairOptions(avatarOptions.top); // Popule et seç
    document.getElementById('attr-accessories').value = avatarOptions.accessories;
    document.getElementById('attr-clothing').value = avatarOptions.clothes;
    document.getElementById('attr-eyes').value = avatarOptions.eyes;
    document.getElementById('attr-eyebrows').value = avatarOptions.eyebrows;
    document.getElementById('attr-mouth').value = avatarOptions.mouth;
    document.getElementById('attr-skinColor').value = avatarOptions.skin;
    document.getElementById('attr-facialHair').value = avatarOptions.facialHair;
    document.getElementById('attr-topColor').value = `#${avatarOptions.topColor}`;
    document.getElementById('attr-clothingColor').value = `#${avatarOptions.clothColor}`;
    document.getElementById('attr-facialHairColor').value = `#${avatarOptions.facialHairColor}`;

    movieModal.style.display = 'block';
};

window.updateHairOptions = (selectedTop = null) => {
    const gender = document.getElementById('attr-gender').value;
    const topSelect = document.getElementById('attr-top');
    const facialHairGroup = document.getElementById('facialHairGroup');

    let options = '';
    if (gender === 'male') {
        options = `
            <option value="shortFlat">Kısa Düz</option>
            <option value="shortCurly">Kısa Kıvırcık</option>
            <option value="shortWaved">Kısa Dalgalı</option>
            <option value="theCaesar">Sezar Kesim</option>
            <option value="hat">Şapka</option>
            <option value="winterHat1">Bere</option>
        `;
        if (facialHairGroup) facialHairGroup.style.display = 'block';
    } else {
        options = `
            <option value="longButNotTooLong">Uzun</option>
            <option value="bob">Küt</option>
            <option value="curly">Kıvırcık</option>
            <option value="shaggy">Dağınık</option>
            <option value="straight01">Düz 1</option>
            <option value="straight02">Düz 2</option>
            <option value="hijab">Başörtüsü</option>
            <option value="turban">Türban</option>
            <option value="winterHat1">Bere</option>
        `;
        if (facialHairGroup) {
            facialHairGroup.style.display = 'none';
            document.getElementById('attr-facialHair').value = 'none';
        }
    }

    topSelect.innerHTML = options;
    if (selectedTop && Array.from(topSelect.options).some(opt => opt.value === selectedTop)) {
        topSelect.value = selectedTop;
    }
};

window.updateAvatarPreview = () => {
    const gender = document.getElementById('attr-gender') ? document.getElementById('attr-gender').value : 'male';
    const top = document.getElementById('attr-top').value;
    const topColor = document.getElementById('attr-topColor').value.replace('#', '');
    const accessories = document.getElementById('attr-accessories').value;
    const clothing = document.getElementById('attr-clothing').value;
    const clothingColor = document.getElementById('attr-clothingColor').value.replace('#', '');
    const facialHairColor = document.getElementById('attr-facialHairColor').value.replace('#', '');
    const eyes = document.getElementById('attr-eyes').value;
    const eyebrows = document.getElementById('attr-eyebrows').value;
    const mouth = document.getElementById('attr-mouth').value;
    const skinColor = document.getElementById('attr-skinColor').value;
    const facialHair = document.getElementById('attr-facialHair') ? document.getElementById('attr-facialHair').value : 'none';

    let newUrl = `https://api.dicebear.com/7.x/avataaars/svg?gender=${gender}&top=${top}&hairColor=${topColor}&clothing=${clothing}&clothesColor=${clothingColor}&eyes=${eyes}&eyebrows=${eyebrows}&mouth=${mouth}&skinColor=${skinColor}&facialHairColor=${facialHairColor}`;

    if (accessories !== 'none') {
        newUrl += `&accessories=${accessories}&accessoriesProbability=100`;
    } else {
        newUrl += `&accessoriesProbability=0`;
    }

    if (facialHair !== 'none' && gender === 'male') {
        newUrl += `&facialHair=${facialHair}&facialHairProbability=100`;
    } else {
        newUrl += `&facialHairProbability=0`;
    }

    document.getElementById('avatarPreviewImg').src = newUrl;
};

window.updateProfile = () => {
    const previewImg = document.getElementById('avatarPreviewImg');
    if (!previewImg) return;

    const newAvatar = previewImg.src;

    // Update current session
    currentUser.avatar = newAvatar;

    // Update persistent user data
    const userIndex = registeredUsers.findIndex(u => u.username === currentUser.name);
    if (userIndex > -1) {
        registeredUsers[userIndex].avatar = newAvatar;
        localStorage.setItem('fpsUsers', JSON.stringify(registeredUsers));
    }

    // Save current session
    if (localStorage.getItem('fpsUser')) {
        localStorage.setItem('fpsUser', JSON.stringify(currentUser));
    } else {
        sessionStorage.setItem('fpsUser', JSON.stringify(currentUser));
    }

    updateProfileUI();
    closeModal();
    alert("Profil ve Avatar başarıyla güncellendi!");
};

window.toggleWatched = (movieId) => {
    const index = watchedList.indexOf(movieId);
    if (index > -1) {
        watchedList.splice(index, 1);
    } else {
        watchedList.push(movieId);
    }
    localStorage.setItem('fpsWatched', JSON.stringify(watchedList));
    updateUI();
    closeModal();
};

window.toggleWatchlist = (movieId) => {
    const index = watchlist.indexOf(movieId);
    if (index > -1) {
        watchlist.splice(index, 1);
    } else {
        watchlist.push(movieId);
    }
    localStorage.setItem('fpsWatchlist', JSON.stringify(watchlist));
    updateUI();
    closeModal();
};

function updateWatchlistBadge() {
    const badge = document.getElementById('watchlistCount');
    if (badge) {
        badge.innerText = watchlist.length;
        badge.style.display = watchlist.length > 0 ? 'inline-flex' : 'none';
    }
}

window.openAddMoviePage = () => {
    modalBody.innerHTML = `
        <div class="add-movie-form">
            <h2>Yeni Film Ekle</h2>
            <div class="form-group">
                <label>Film Adı</label>
                <input type="text" id="newTitle" placeholder="Örn: Inception">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Yıl</label>
                    <input type="number" id="newYear" placeholder="2024">
                </div>
                <div class="form-group">
                    <label>Tür</label>
                    <select id="newGenre">
                        <option>Aksiyon</option>
                        <option>Bilim Kurgu</option>
                        <option>Dram</option>
                        <option>Komedi</option>
                        <option>Animasyon</option>
                        <option>Korku</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Afiş URL (Opsiyonel)</label>
                <input type="text" id="newPoster" placeholder="https://...">
            </div>
            <div class="form-group">
                <label>Açıklama</label>
                <textarea id="newDesc" rows="3"></textarea>
            </div>
            <button class="btn-primary" onclick="addNewMovie()">Kaydet</button>
        </div>
    `;
    movieModal.style.display = 'block';
};

window.addNewMovie = () => {
    const title = document.getElementById('newTitle').value;
    const year = document.getElementById('newYear').value;
    const genre = document.getElementById('newGenre').value;
    const poster = document.getElementById('newPoster').value || "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80";
    const desc = document.getElementById('newDesc').value;

    if (!title || !year) return alert("Lütfen gerekli alanları doldurun!");

    const newMovie = {
        id: Date.now(),
        title,
        year,
        genre,
        poster,
        description: desc,
        rating: "-",
        duration: "-"
    };

    userAddedMovies.push(newMovie);
    localStorage.setItem('fpsUserMovies', JSON.stringify(userAddedMovies));
    updateUI();
    closeModal();
};

function updateStats() {
    const totalWatched = document.getElementById('totalWatched');
    const avgRating = document.getElementById('avgRating');

    totalWatched.innerText = myRatings.length;

    if (myRatings.length > 0) {
        const sum = myRatings.reduce((acc, curr) => acc + curr.myScore, 0);
        avgRating.innerText = (sum / myRatings.length).toFixed(1);
    } else {
        avgRating.innerText = "0.0";
    }
}

function updateUI() {
    const allAvailableMovies = [...movies, ...userAddedMovies];
    renderMovies(allAvailableMovies, discoverGrid);
    renderMovies(myRatings, ratingsGrid);

    const watchedMovies = allAvailableMovies.filter(m => watchedList.includes(m.id));
    renderMovies(watchedMovies, watchedGrid);

    const watchlistMovies = allAvailableMovies.filter(m => watchlist.includes(m.id));
    renderMovies(watchlistMovies, watchlistGrid);

    updateStats();
    renderMovieOfTheDay();
    updateWatchlistBadge();
}

function renderMovieOfTheDay() {
    const container = document.getElementById('featuredMovieContainer');
    if (!container || !movieOfTheDay) return;

    container.innerHTML = `
        <div class="featured-card">
            <div class="featured-badge">Günün Filmi</div>
            <div class="featured-content">
                <h2>${movieOfTheDay.title}</h2>
                <div class="featured-meta">
                    <span><i class="fas fa-calendar"></i> ${movieOfTheDay.year}</span>
                    <span><i class="fas fa-tag"></i> ${movieOfTheDay.genre}</span>
                    <span><i class="fas fa-star"></i> IMDB: ${movieOfTheDay.rating}</span>
                </div>
                <p>${movieOfTheDay.description.substring(0, 150)}...</p>
                <button class="btn-primary" onclick="openMovieById(${movieOfTheDay.id})">
                    <i class="fas fa-info-circle"></i> Detayları Gör
                </button>
            </div>
        </div>
    `;
}

window.openMovieById = (id) => {
    const allAvailableMovies = [...movies, ...userAddedMovies];
    const movie = allAvailableMovies.find(m => m.id === id);
    if (movie) openMovieModal(movie);
};

function setupEventListeners() {
    // Navigation
    navItems.forEach(item => {
        item.onclick = () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const sectionId = item.getAttribute('data-section') + 'Section';
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');

            const allAvailableMovies = [...movies, ...userAddedMovies];
            if (sectionId === 'watchedSection') {
                const watchedMovies = allAvailableMovies.filter(m => watchedList.includes(m.id));
                renderMovies(watchedMovies, watchedGrid);
            }
            if (sectionId === 'myRatingsSection') renderMovies(myRatings, ratingsGrid);
            if (sectionId === 'watchlistSection') {
                const watchlistMovies = allAvailableMovies.filter(m => watchlist.includes(m.id));
                renderMovies(watchlistMovies, watchlistGrid);
            }
        };
    });

    // Filters
    const filterItems = document.querySelectorAll('.filter-item');
    filterItems.forEach(item => {
        item.onclick = () => {
            filterItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const filter = item.innerText.toLowerCase();
            const allAvailableMovies = [...movies, ...userAddedMovies];

            let filtered;
            if (filter === 'hepsi') {
                filtered = allAvailableMovies;
            } else if (filter === 'dizi' || filter === 'film') {
                filtered = allAvailableMovies.filter(m =>
                    (m.type || '').toLowerCase() === filter
                );
            } else {
                filtered = allAvailableMovies.filter(m =>
                    m.genre.toLowerCase() === filter ||
                    (m.platform && m.platform.toLowerCase() === filter)
                );
            }
            renderMovies(filtered, discoverGrid);
        };
    });

    // Modal Close
    const closeBtn = document.querySelector('.close-modal');
    closeBtn.onclick = closeModal;
    window.onclick = (e) => { if (e.target == movieModal) closeModal(); };

    // Search
    const toTurkishLowerCase = (str) => {
        return str.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();
    };

    document.getElementById('movieSearch').oninput = (e) => {
        const term = toTurkishLowerCase(e.target.value);
        const allAvailableMovies = [...movies, ...userAddedMovies];
        const filtered = allAvailableMovies.filter(m =>
            toTurkishLowerCase(m.title).includes(term)
        );
        renderMovies(filtered, discoverGrid);
    };

    // Add Movie Button
    document.getElementById('addMovieBtn').onclick = window.openAddMoviePage;

    // Tournament
    document.getElementById('startTournamentBtn').onclick = startTournament;
}

// --- TOURNAMENT LOGIC ---
let tournamentParticipants = [];
let currentRound = [];
let nextRound = [];

function startTournament() {
    const allAvailableMovies = [...movies, ...userAddedMovies];
    // Pick 8 random movies
    tournamentParticipants = [...allAvailableMovies]
        .sort(() => 0.5 - Math.random())
        .slice(0, 8);

    currentRound = [...tournamentParticipants];
    nextRound = [];
    renderNextMatch();
}

function renderNextMatch() {
    const core = document.getElementById('tournamentCore');
    if (currentRound.length < 2) {
        if (nextRound.length === 0 && currentRound.length === 1) {
            // We have a champion!
            showChampion(currentRound[0]);
            return;
        }
        // Round finished, move to next
        currentRound = [...nextRound];
        nextRound = [];
        if (currentRound.length < 2) {
            showChampion(currentRound[0]);
            return;
        }
    }

    const m1 = currentRound.shift();
    const m2 = currentRound.shift();

    core.innerHTML = `
        <div class="match-grid">
            <div class="match-card text-match" onclick="selectWinner(${JSON.stringify(m1).replace(/"/g, '&quot;')}, ${JSON.stringify(m2).replace(/"/g, '&quot;')}, 1)">
                <div class="movie-info-large">
                    <h3>${m1.title}</h3>
                    <span class="meta-tag">${m1.genre}</span>
                </div>
            </div>
            <div class="vs-badge">VS</div>
            <div class="match-card text-match" onclick="selectWinner(${JSON.stringify(m2).replace(/"/g, '&quot;')}, ${JSON.stringify(m1).replace(/"/g, '&quot;')}, 2)">
                <div class="movie-info-large">
                    <h3>${m2.title}</h3>
                    <span class="meta-tag">${m2.genre}</span>
                </div>
            </div>
        </div>
        <p>Geriye Kalan: ${currentRound.length / 2 + nextRound.length + 1} Eşleşme</p>
    `;
}

window.selectWinner = (winner, loser, side) => {
    nextRound.push(winner);
    // Add subtle visual feedback if needed, but for now just move on
    renderNextMatch();
};

function showChampion(movie) {
    const core = document.getElementById('tournamentCore');
    core.innerHTML = `
        <div class="champion-card">
            <i class="fas fa-crown fa-5x" style="color: #fbbf24; margin-bottom: 2rem;"></i>
            <h1 style="font-size: 3rem; margin-bottom: 1rem;">${movie.title}</h1>
            <p style="font-size: 1.2rem; color: var(--text-muted);">${movie.genre} | ${movie.year}</p>
            <div class="champion-summary" style="max-width: 600px; margin: 2rem auto; padding: 2rem; background: var(--glass); border-radius: 20px;">
                <p>${movie.description}</p>
            </div>
            <button class="btn-primary btn-large" onclick="startTournament()" style="margin-top: 2rem;">Tekrar Oyna</button>
        </div>
    `;
}

function closeModal() {
    movieModal.style.display = 'none';
}
