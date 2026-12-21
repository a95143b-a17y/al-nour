/* AL NOUR — bibliothèques documentées v2
   Hadiths : HaditHub, uniquement corpus réutilisables (fawazahmed0 / hadithkg).
   Histoire et connaissances : extraits encyclopédiques Wikimedia avec liens et attribution.
   Quiz : 500 questions de compréhension construites à partir de fiches réellement chargées.
*/
(() => {
  "use strict";

  const MAX = 500;
  const PAGE_SIZE = 20;
  const CACHE_KEY = "alnour_catalogues_v3";
  const CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
  const HADITHUB = "https://hadithub.com/api/v1";
  const WIKI_LANGS = ["fr", "en", "es", "de", "pt", "tr", "id", "ur", "bn"];

  const copy = {
    fr: {
      navHadiths:"Hadiths", navHistory:"Histoire", navKnowledge:"Connaissances", navQuiz:"Quiz",
      hadiths:"Hadiths", hadithDesc:"500 références de hadiths minimum, issues de corpus dont la réutilisation est autorisée. Chaque fiche affiche le recueil, la référence, le classement disponible et la source.",
      history:"Histoire islamique", historyDesc:"500 fiches encyclopédiques sur les périodes, les sociétés, les dynasties, les lieux, les sciences et les personnalités de l’histoire du monde musulman.",
      knowledge:"Connaissances islamiques", knowledgeDesc:"500 fiches de culture générale sur le Coran, les sciences islamiques, les pratiques, les notions, l’éthique et les traditions. Ces fiches ne constituent pas des avis religieux.",
      quiz:"Quiz et apprentissage", quizDesc:"Une banque de 500 questions de compréhension, liées aux fiches documentaires. Chaque réponse est accompagnée d’un extrait et d’un lien vers sa source.",
      all:"Tous", searchHadith:"Rechercher un texte, un recueil, un narrateur ou une référence…",
      searchHistory:"Rechercher une période, un événement, un lieu ou une personnalité…",
      searchKnowledge:"Rechercher une notion, une pratique ou un thème…",
      loading:"Chargement des données…", retry:"Réessayer", more:"Afficher 20 fiches supplémentaires",
      source:"Source", sourceLink:"Consulter la source", historyLink:"Historique de l’article",
      grade:"Classement", gradeUnknown:"Non indiqué par la source", narrator:"Rapporteur",
      arabic:"Texte arabe", translation:"Traduction", noTranslation:"Aucune traduction disponible dans cette langue.",
      hadithReady:"hadiths chargés", historyReady:"fiches historiques chargées", knowledgeReady:"fiches de connaissances chargées",
      sourceNote:"Les fiches historiques et pédagogiques sont des résumés encyclopédiques Wikimedia. Elles doivent être lues avec leur source et ne remplacent pas une validation savante.",
      wikiCredit:"Islam Museum · fiches publiées · données CC0 1.0, textes CC BY-SA 4.0. Ouvrez chaque fiche pour consulter ses références. · metadata CC0 1.0; text CC BY-SA 4.0.",
      startQuiz:"Lancer 10 questions", next:"Question suivante", restart:"Recommencer", choose:"Choisissez la bonne réponse.",
      question:"À quel sujet renvoie cet extrait ?", correct:"Bonne réponse.", incorrect:"Ce n’est pas la bonne réponse.",
      explanation:"Explication et source", finish:"Quiz terminé", score:"Votre score", of:"sur", noData:"Aucune fiche chargée pour le moment.",
      languageFallback:"La source ne propose pas assez de résultats dans cette langue. Les fiches complémentaires signalent leur langue d’origine.",
      loadingHadith:"Chargement des corpus autorisés…", loadingHistory:"Recherche des sources historiques…",
      loadingKnowledge:"Recherche des fiches de connaissance…", quizCount:"questions disponibles",
      category:"Thème", filterAll:"Tous les thèmes", difficulty:"Longueur de l’extrait",
      short:"Court", medium:"Moyen", long:"Approfondi", attribution:"Attribution",
      hadithLicence:"Les textes sont limités aux sources qui autorisent explicitement leur redistribution. Les licences et attributions sont affichées sur chaque fiche.",
      retryError:"La source n’a pas répondu. Aucune entrée fictive n’a été ajoutée."
    },
    en: {
      navHadiths:"Hadiths", navHistory:"History", navKnowledge:"Knowledge", navQuiz:"Quiz",
      hadiths:"Hadiths", hadithDesc:"At least 500 hadith references from corpora that allow reuse. Each item shows its collection, reference, available grading and source.",
      history:"Islamic history", historyDesc:"500 encyclopedic entries on periods, societies, dynasties, places, sciences and figures in the history of the Muslim world.",
      knowledge:"Islamic knowledge", knowledgeDesc:"500 general-knowledge entries on the Quran, Islamic studies, practices, concepts, ethics and traditions. These are not religious rulings.",
      quiz:"Quiz and learning", quizDesc:"A bank of 500 comprehension questions linked to source entries. Each answer includes an excerpt and a link to its source.",
      all:"All", searchHadith:"Search text, collection, narrator or reference…",
      searchHistory:"Search a period, event, place or figure…", searchKnowledge:"Search a concept, practice or topic…",
      loading:"Loading data…", retry:"Try again", more:"Show 20 more entries",
      source:"Source", sourceLink:"Open source", historyLink:"Article history",
      grade:"Grade", gradeUnknown:"Not provided by the source", narrator:"Narrator",
      arabic:"Arabic text", translation:"Translation", noTranslation:"No translation available in this language.",
      hadithReady:"hadiths loaded", historyReady:"history entries loaded", knowledgeReady:"knowledge entries loaded",
      sourceNote:"History and learning entries are Wikimedia encyclopedia summaries. Read each item with its source; they are not a substitute for scholarly review.",
      wikiCredit:"Islam Museum · published entries · CC0 1.0 data, CC BY-SA 4.0 prose. Open each record for its references. · metadata CC0 1.0; text CC BY-SA 4.0.",
      startQuiz:"Start 10 questions", next:"Next question", restart:"Start again", choose:"Choose the correct answer.",
      question:"Which topic does this excerpt describe?", correct:"Correct answer.", incorrect:"That is not the correct answer.",
      explanation:"Explanation and source", finish:"Quiz complete", score:"Your score", of:"out of", noData:"No entries loaded yet.",
      languageFallback:"The source returned too few results in this language. Supplementary entries show their original language.",
      loadingHadith:"Loading reusable collections…", loadingHistory:"Searching historical sources…",
      loadingKnowledge:"Searching knowledge entries…", quizCount:"questions available",
      category:"Topic", filterAll:"All topics", difficulty:"Excerpt length",
      short:"Short", medium:"Medium", long:"In-depth", attribution:"Attribution",
      hadithLicence:"Texts are limited to sources that explicitly allow redistribution. Licences and attribution appear on each entry.",
      retryError:"The source did not respond. No fictional entries were added."
    },
    es: {
      navHadiths:"Hadices", navHistory:"Historia", navKnowledge:"Conocimientos", navQuiz:"Cuestionarios",
      hadiths:"Hadices", hadithDesc:"Al menos 500 referencias de hadices procedentes de corpus cuya reutilización está permitida. Cada ficha muestra colección, referencia, clasificación disponible y fuente.",
      history:"Historia islámica", historyDesc:"500 fichas enciclopédicas sobre periodos, sociedades, dinastías, lugares, ciencias y figuras de la historia del mundo musulmán.",
      knowledge:"Conocimientos islámicos", knowledgeDesc:"500 fichas de cultura general sobre el Corán, las ciencias islámicas, las prácticas, los conceptos, la ética y las tradiciones. No son dictámenes religiosos.",
      quiz:"Cuestionarios y aprendizaje", quizDesc:"Banco de 500 preguntas de comprensión vinculadas a fichas documentales. Cada respuesta incluye un extracto y su fuente.",
      all:"Todos", searchHadith:"Buscar texto, colección, narrador o referencia…",
      searchHistory:"Buscar un periodo, acontecimiento, lugar o personaje…", searchKnowledge:"Buscar un concepto, práctica o tema…",
      loading:"Cargando datos…", retry:"Reintentar", more:"Mostrar 20 fichas más",
      source:"Fuente", sourceLink:"Consultar la fuente", historyLink:"Historial del artículo",
      grade:"Clasificación", gradeUnknown:"No indicada por la fuente", narrator:"Narrador",
      arabic:"Texto árabe", translation:"Traducción", noTranslation:"No hay traducción disponible en este idioma.",
      hadithReady:"hadices cargados", historyReady:"fichas históricas cargadas", knowledgeReady:"fichas de conocimientos cargadas",
      sourceNote:"Las fichas históricas y educativas son resúmenes enciclopédicos de Wikimedia. Deben consultarse con su fuente y no sustituyen una revisión académica.",
      wikiCredit:"Islam Museum · fichas publicadas · datos CC0 1.0 y textos CC BY-SA 4.0. Abra cada ficha para consultar sus referencias. · metadata CC0 1.0; text CC BY-SA 4.0.",
      startQuiz:"Iniciar 10 preguntas", next:"Siguiente pregunta", restart:"Volver a empezar", choose:"Elige la respuesta correcta.",
      question:"¿Qué tema describe este fragmento?", correct:"Respuesta correcta.", incorrect:"Esa no es la respuesta correcta.",
      explanation:"Explicación y fuente", finish:"Cuestionario terminado", score:"Tu puntuación", of:"de", noData:"Aún no se han cargado fichas.",
      languageFallback:"La fuente ofrece pocos resultados en este idioma. Las fichas complementarias indican su idioma original.",
      loadingHadith:"Cargando colecciones reutilizables…", loadingHistory:"Buscando fuentes históricas…",
      loadingKnowledge:"Buscando fichas de conocimiento…", quizCount:"preguntas disponibles",
      category:"Tema", filterAll:"Todos los temas", difficulty:"Longitud del extracto",
      short:"Corto", medium:"Medio", long:"Ampliado", attribution:"Atribución",
      hadithLicence:"Los textos se limitan a fuentes que permiten expresamente su redistribución. Las licencias y atribuciones aparecen en cada ficha.",
      retryError:"La fuente no respondió. No se añadieron entradas ficticias."
    },
    de: {
      navHadiths:"Hadithe", navHistory:"Geschichte", navKnowledge:"Wissen", navQuiz:"Quiz",
      hadiths:"Hadithe", hadithDesc:"Mindestens 500 Hadith-Referenzen aus Korpora, deren Weiterverwendung erlaubt ist. Jeder Eintrag zeigt Sammlung, Referenz, verfügbare Einstufung und Quelle.",
      history:"Islamische Geschichte", historyDesc:"500 enzyklopädische Einträge zu Epochen, Gesellschaften, Dynastien, Orten, Wissenschaften und Persönlichkeiten der muslimischen Welt.",
      knowledge:"Islamisches Wissen", knowledgeDesc:"500 Wissenseinträge zu Koran, Islamwissenschaften, Praktiken, Begriffen, Ethik und Traditionen. Dies sind keine religiösen Rechtsgutachten.",
      quiz:"Quiz und Lernen", quizDesc:"Ein Bestand von 500 Verständnisfragen mit Quellenbezug. Jede Antwort enthält einen Auszug und einen Link zur Quelle.",
      all:"Alle", searchHadith:"Text, Sammlung, Überlieferer oder Referenz suchen…",
      searchHistory:"Epoche, Ereignis, Ort oder Persönlichkeit suchen…", searchKnowledge:"Begriff, Praxis oder Thema suchen…",
      loading:"Daten werden geladen…", retry:"Erneut versuchen", more:"20 weitere Einträge anzeigen",
      source:"Quelle", sourceLink:"Quelle öffnen", historyLink:"Versionsgeschichte",
      grade:"Einstufung", gradeUnknown:"Von der Quelle nicht angegeben", narrator:"Überlieferer",
      arabic:"Arabischer Text", translation:"Übersetzung", noTranslation:"Keine Übersetzung in dieser Sprache verfügbar.",
      hadithReady:"Hadithe geladen", historyReady:"Geschichtseinträge geladen", knowledgeReady:"Wissenseinträge geladen",
      sourceNote:"Geschichts- und Wissenseinträge sind enzyklopädische Wikimedia-Zusammenfassungen. Bitte die jeweilige Quelle beachten; sie ersetzen keine fachwissenschaftliche Prüfung.",
      wikiCredit:"Islam Museum · veröffentlichte Einträge · Daten CC0 1.0, Texte CC BY-SA 4.0. Öffnen Sie jeden Eintrag für Quellen. · metadata CC0 1.0; text CC BY-SA 4.0.",
      startQuiz:"10 Fragen starten", next:"Nächste Frage", restart:"Neu starten", choose:"Wähle die richtige Antwort.",
      question:"Welches Thema beschreibt dieser Auszug?", correct:"Richtige Antwort.", incorrect:"Das ist nicht die richtige Antwort.",
      explanation:"Erklärung und Quelle", finish:"Quiz beendet", score:"Dein Ergebnis", of:"von", noData:"Noch keine Einträge geladen.",
      languageFallback:"Die Quelle lieferte zu wenige Ergebnisse in dieser Sprache. Ergänzende Einträge zeigen ihre Ursprungssprache.",
      loadingHadith:"Wiederverwendbare Sammlungen werden geladen…", loadingHistory:"Historische Quellen werden gesucht…",
      loadingKnowledge:"Wissenseinträge werden gesucht…", quizCount:"Fragen verfügbar",
      category:"Thema", filterAll:"Alle Themen", difficulty:"Länge des Auszugs",
      short:"Kurz", medium:"Mittel", long:"Ausführlich", attribution:"Namensnennung",
      hadithLicence:"Texte stammen nur aus Quellen, die eine Weiterverbreitung ausdrücklich erlauben. Lizenzen und Namensnennung stehen bei jedem Eintrag.",
      retryError:"Die Quelle hat nicht geantwortet. Es wurden keine fiktiven Einträge hinzugefügt."
    },
    pt: {
      navHadiths:"Hadiths", navHistory:"História", navKnowledge:"Conhecimentos", navQuiz:"Questionários",
      hadiths:"Hadiths", hadithDesc:"Pelo menos 500 referências de hadiths de coleções cuja reutilização é permitida. Cada ficha apresenta coleção, referência, classificação disponível e fonte.",
      history:"História islâmica", historyDesc:"500 fichas enciclopédicas sobre períodos, sociedades, dinastias, lugares, ciências e figuras da história do mundo muçulmano.",
      knowledge:"Conhecimentos islâmicos", knowledgeDesc:"500 fichas de cultura geral sobre o Alcorão, estudos islâmicos, práticas, conceitos, ética e tradições. Não são pareceres religiosos.",
      quiz:"Questionários e aprendizagem", quizDesc:"Banco de 500 perguntas de compreensão ligadas às fichas. Cada resposta inclui um excerto e a respetiva fonte.",
      all:"Todos", searchHadith:"Pesquisar texto, coleção, narrador ou referência…",
      searchHistory:"Pesquisar período, acontecimento, local ou personalidade…", searchKnowledge:"Pesquisar conceito, prática ou tema…",
      loading:"A carregar dados…", retry:"Tentar novamente", more:"Mostrar mais 20 fichas",
      source:"Fonte", sourceLink:"Consultar fonte", historyLink:"Histórico do artigo",
      grade:"Classificação", gradeUnknown:"Não indicada pela fonte", narrator:"Narrador",
      arabic:"Texto árabe", translation:"Tradução", noTranslation:"Não existe tradução disponível neste idioma.",
      hadithReady:"hadiths carregados", historyReady:"fichas históricas carregadas", knowledgeReady:"fichas de conhecimento carregadas",
      sourceNote:"As fichas históricas e pedagógicas são resumos enciclopédicos da Wikimedia. Consulte a fonte; não substituem validação académica ou religiosa.",
      wikiCredit:"Islam Museum · fichas publicadas · dados CC0 1.0 e textos CC BY-SA 4.0. Abra cada ficha para consultar as referências. · metadata CC0 1.0; text CC BY-SA 4.0.",
      startQuiz:"Iniciar 10 perguntas", next:"Pergunta seguinte", restart:"Recomeçar", choose:"Escolha a resposta correta.",
      question:"Que tema é descrito neste excerto?", correct:"Resposta correta.", incorrect:"Essa não é a resposta correta.",
      explanation:"Explicação e fonte", finish:"Questionário concluído", score:"A sua pontuação", of:"de", noData:"Ainda não há fichas carregadas.",
      languageFallback:"A fonte apresentou poucos resultados neste idioma. As fichas complementares indicam o idioma original.",
      loadingHadith:"A carregar coleções reutilizáveis…", loadingHistory:"A pesquisar fontes históricas…",
      loadingKnowledge:"A pesquisar fichas de conhecimento…", quizCount:"perguntas disponíveis",
      category:"Tema", filterAll:"Todos os temas", difficulty:"Extensão do excerto",
      short:"Curto", medium:"Médio", long:"Aprofundado", attribution:"Atribuição",
      hadithLicence:"Os textos limitam-se a fontes que permitem expressamente a redistribuição. As licenças e atribuições aparecem em cada ficha.",
      retryError:"A fonte não respondeu. Não foram adicionadas entradas fictícias."
    },
    tr: {
      navHadiths:"Hadisler", navHistory:"Tarih", navKnowledge:"Bilgiler", navQuiz:"Testler",
      hadiths:"Hadisler", hadithDesc:"Yeniden kullanıma izin veren kaynaklardan en az 500 hadis referansı. Her kartta koleksiyon, kaynak numarası, mevcut derece ve kaynak bağlantısı yer alır.",
      history:"İslam tarihi", historyDesc:"Müslüman dünyanın dönemleri, toplumları, hanedanları, yerleri, bilimleri ve önemli şahsiyetleri hakkında 500 ansiklopedik kayıt.",
      knowledge:"İslami bilgiler", knowledgeDesc:"Kur’an, İslam ilimleri, ibadetler, kavramlar, ahlak ve gelenekler hakkında 500 genel bilgi kartı. Bunlar dinî hüküm değildir.",
      quiz:"Test ve öğrenme", quizDesc:"Kaynaklı bilgi kartlarına bağlı 500 anlama sorusu. Her cevapta bir alıntı ve kaynak bağlantısı bulunur.",
      all:"Tümü", searchHadith:"Metin, koleksiyon, ravi veya referans ara…",
      searchHistory:"Dönem, olay, yer veya kişi ara…", searchKnowledge:"Kavram, uygulama veya konu ara…",
      loading:"Veriler yükleniyor…", retry:"Yeniden dene", more:"20 kayıt daha göster",
      source:"Kaynak", sourceLink:"Kaynağı aç", historyLink:"Makale geçmişi",
      grade:"Derece", gradeUnknown:"Kaynakta belirtilmemiş", narrator:"Ravi",
      arabic:"Arapça metin", translation:"Çeviri", noTranslation:"Bu dilde çeviri bulunmuyor.",
      hadithReady:"hadis yüklendi", historyReady:"tarih kaydı yüklendi", knowledgeReady:"bilgi kartı yüklendi",
      sourceNote:"Tarih ve eğitim kayıtları Wikimedia ansiklopedi özetleridir. Kaynaklarıyla birlikte okunmalıdır; akademik veya dinî incelemenin yerini tutmaz.",
      wikiCredit:"Islam Museum · yayımlanmış kayıtlar · CC0 1.0 veri, CC BY-SA 4.0 metin. Kaynaklar için kaydı açın. · metadata CC0 1.0; text CC BY-SA 4.0.",
      startQuiz:"10 soruya başla", next:"Sonraki soru", restart:"Yeniden başla", choose:"Doğru cevabı seçin.",
      question:"Bu alıntı hangi konuyu anlatıyor?", correct:"Doğru cevap.", incorrect:"Bu doğru cevap değil.",
      explanation:"Açıklama ve kaynak", finish:"Test tamamlandı", score:"Puanınız", of:"/", noData:"Henüz kayıt yüklenmedi.",
      languageFallback:"Kaynak bu dilde yeterli sonuç vermedi. Ek kayıtlar özgün dillerini belirtir.",
      loadingHadith:"Yeniden kullanıma açık koleksiyonlar yükleniyor…", loadingHistory:"Tarih kaynakları aranıyor…",
      loadingKnowledge:"Bilgi kayıtları aranıyor…", quizCount:"soru mevcut",
      category:"Konu", filterAll:"Tüm konular", difficulty:"Alıntı uzunluğu",
      short:"Kısa", medium:"Orta", long:"Ayrıntılı", attribution:"Atıf",
      hadithLicence:"Yalnızca yeniden dağıtıma açıkça izin veren kaynakların metinleri kullanılır. Lisans ve atıf her kartta gösterilir.",
      retryError:"Kaynak yanıt vermedi. Uydurma kayıt eklenmedi."
    },
    id: {
      navHadiths:"Hadis", navHistory:"Sejarah", navKnowledge:"Pengetahuan", navQuiz:"Kuis",
      hadiths:"Hadis", hadithDesc:"Sedikitnya 500 referensi hadis dari korpus yang mengizinkan penggunaan ulang. Setiap kartu menampilkan koleksi, nomor rujukan, penilaian yang tersedia, dan sumber.",
      history:"Sejarah Islam", historyDesc:"500 entri ensiklopedis tentang periode, masyarakat, dinasti, tempat, ilmu, dan tokoh dalam sejarah dunia Muslim.",
      knowledge:"Pengetahuan Islam", knowledgeDesc:"500 kartu pengetahuan umum tentang Al-Qur’an, ilmu Islam, praktik, konsep, etika, dan tradisi. Ini bukan fatwa.",
      quiz:"Kuis dan pembelajaran", quizDesc:"Kumpulan 500 pertanyaan pemahaman yang terhubung dengan kartu sumber. Setiap jawaban menyertakan kutipan dan tautan sumber.",
      all:"Semua", searchHadith:"Cari teks, koleksi, perawi, atau referensi…",
      searchHistory:"Cari periode, peristiwa, tempat, atau tokoh…", searchKnowledge:"Cari konsep, praktik, atau topik…",
      loading:"Memuat data…", retry:"Coba lagi", more:"Tampilkan 20 entri lagi",
      source:"Sumber", sourceLink:"Buka sumber", historyLink:"Riwayat artikel",
      grade:"Derajat", gradeUnknown:"Tidak disebutkan oleh sumber", narrator:"Perawi",
      arabic:"Teks Arab", translation:"Terjemahan", noTranslation:"Terjemahan dalam bahasa ini tidak tersedia.",
      hadithReady:"hadis dimuat", historyReady:"entri sejarah dimuat", knowledgeReady:"entri pengetahuan dimuat",
      sourceNote:"Entri sejarah dan pembelajaran adalah ringkasan ensiklopedia Wikimedia. Baca bersama sumbernya; bukan pengganti telaah ilmiah atau keagamaan.",
      wikiCredit:"Islam Museum · entri terbit · data CC0 1.0, teks CC BY-SA 4.0. Buka setiap entri untuk melihat sumber. · metadata CC0 1.0; text CC BY-SA 4.0.",
      startQuiz:"Mulai 10 pertanyaan", next:"Pertanyaan berikutnya", restart:"Ulangi", choose:"Pilih jawaban yang benar.",
      question:"Topik apa yang dijelaskan dalam kutipan ini?", correct:"Jawaban benar.", incorrect:"Jawaban tersebut belum benar.",
      explanation:"Penjelasan dan sumber", finish:"Kuis selesai", score:"Skor Anda", of:"dari", noData:"Belum ada entri yang dimuat.",
      languageFallback:"Sumber memberikan terlalu sedikit hasil dalam bahasa ini. Entri tambahan akan menampilkan bahasa aslinya.",
      loadingHadith:"Memuat koleksi yang dapat digunakan ulang…", loadingHistory:"Mencari sumber sejarah…",
      loadingKnowledge:"Mencari entri pengetahuan…", quizCount:"pertanyaan tersedia",
      category:"Topik", filterAll:"Semua topik", difficulty:"Panjang kutipan",
      short:"Singkat", medium:"Sedang", long:"Mendalam", attribution:"Atribusi",
      hadithLicence:"Teks hanya diambil dari sumber yang secara eksplisit mengizinkan redistribusi. Lisensi dan atribusi ditampilkan pada setiap kartu.",
      retryError:"Sumber tidak merespons. Tidak ada entri fiktif yang ditambahkan."
    },
    ur: {
      navHadiths:"احادیث", navHistory:"تاریخ", navKnowledge:"معلومات", navQuiz:"کوئز",
      hadiths:"احادیث", hadithDesc:"ایسے مجموعوں سے کم از کم 500 حدیثی حوالہ جات جن کی دوبارہ اشاعت کی اجازت ہے۔ ہر اندراج میں مجموعہ، حوالہ، دستیاب درجہ اور ماخذ دکھایا جاتا ہے۔",
      history:"اسلامی تاریخ", historyDesc:"مسلم دنیا کے ادوار، معاشروں، سلطنتوں، مقامات، علوم اور شخصیات پر 500 دائرۃ المعارف کے اندراجات۔",
      knowledge:"اسلامی معلومات", knowledgeDesc:"قرآن، اسلامی علوم، عبادات، اصطلاحات، اخلاق اور روایات پر 500 عمومی معلوماتی مضامین۔ یہ شرعی فتوے نہیں ہیں۔",
      quiz:"کوئز اور سیکھنا", quizDesc:"ماخذ کے ساتھ 500 فہم کے سوالات۔ ہر جواب میں اقتباس اور اصل ماخذ کا لنک شامل ہے۔",
      all:"تمام", searchHadith:"متن، مجموعہ، راوی یا حوالہ تلاش کریں…",
      searchHistory:"دور، واقعہ، مقام یا شخصیت تلاش کریں…", searchKnowledge:"اصطلاح، عمل یا موضوع تلاش کریں…",
      loading:"معلومات لوڈ ہو رہی ہیں…", retry:"دوبارہ کوشش کریں", more:"مزید 20 اندراجات دکھائیں",
      source:"ماخذ", sourceLink:"ماخذ دیکھیں", historyLink:"مضمون کی تاریخ",
      grade:"درجہ", gradeUnknown:"ماخذ میں درج نہیں", narrator:"راوی",
      arabic:"عربی متن", translation:"ترجمہ", noTranslation:"اس زبان میں ترجمہ دستیاب نہیں۔",
      hadithReady:"احادیث لوڈ ہوئیں", historyReady:"تاریخی اندراجات لوڈ ہوئے", knowledgeReady:"معلوماتی اندراجات لوڈ ہوئے",
      sourceNote:"تاریخی اور تعلیمی اندراجات Wikimedia کے دائرۃ المعارف کے خلاصے ہیں۔ انہیں اصل ماخذ کے ساتھ پڑھیں؛ یہ علمی یا دینی تحقیق کا متبادل نہیں۔",
      wikiCredit:"Islam Museum · شائع شدہ اندراجات · ڈیٹا CC0 1.0، متن CC BY-SA 4.0۔ حوالوں کے لیے ہر اندراج کھولیں۔ · metadata CC0 1.0; text CC BY-SA 4.0.",
      startQuiz:"10 سوال شروع کریں", next:"اگلا سوال", restart:"دوبارہ شروع کریں", choose:"درست جواب منتخب کریں۔",
      question:"یہ اقتباس کس موضوع کی وضاحت کرتا ہے؟", correct:"درست جواب۔", incorrect:"یہ درست جواب نہیں۔",
      explanation:"وضاحت اور ماخذ", finish:"کوئز مکمل", score:"آپ کا اسکور", of:"میں سے", noData:"ابھی کوئی اندراج لوڈ نہیں ہوا۔",
      languageFallback:"اس زبان میں ماخذ کے نتائج ناکافی ہیں۔ اضافی اندراجات اپنی اصل زبان ظاہر کریں گے۔",
      loadingHadith:"قابلِ استعمال مجموعے لوڈ ہو رہے ہیں…", loadingHistory:"تاریخی ماخذ تلاش ہو رہے ہیں…",
      loadingKnowledge:"معلوماتی اندراجات تلاش ہو رہے ہیں…", quizCount:"سوالات دستیاب",
      category:"موضوع", filterAll:"تمام موضوعات", difficulty:"اقتباس کی طوالت",
      short:"مختصر", medium:"درمیانہ", long:"تفصیلی", attribution:"ماخذ کا انتساب",
      hadithLicence:"صرف انہی ماخذوں کے متن استعمال کیے گئے ہیں جو دوبارہ اشاعت کی واضح اجازت دیتے ہیں۔ لائسنس اور انتساب ہر کارڈ پر دکھایا جاتا ہے۔",
      retryError:"ماخذ نے جواب نہیں دیا۔ کوئی فرضی اندراج شامل نہیں کیا گیا۔"
    },
    bn: {
      navHadiths:"হাদিস", navHistory:"ইতিহাস", navKnowledge:"জ্ঞান", navQuiz:"কুইজ",
      hadiths:"হাদিস", hadithDesc:"পুনর্ব্যবহারের অনুমতিযুক্ত সংগ্রহ থেকে অন্তত ৫০০টি হাদিসের রেফারেন্স। প্রতিটি কার্ডে সংগ্রহ, রেফারেন্স, উপলব্ধ মান এবং উৎস দেখানো হবে।",
      history:"ইসলামের ইতিহাস", historyDesc:"মুসলিম বিশ্বের যুগ, সমাজ, রাজবংশ, স্থান, বিজ্ঞান ও ব্যক্তিত্ব নিয়ে ৫০০টি বিশ্বকোষভিত্তিক নথি।",
      knowledge:"ইসলামি জ্ঞান", knowledgeDesc:"কুরআন, ইসলামি বিদ্যা, অনুশীলন, ধারণা, নৈতিকতা ও ঐতিহ্য নিয়ে ৫০০টি সাধারণ জ্ঞান কার্ড। এগুলো ধর্মীয় ফতোয়া নয়।",
      quiz:"কুইজ ও শেখা", quizDesc:"উৎসনির্ভর ৫০০টি অনুধাবনমূলক প্রশ্ন। প্রতিটি উত্তরে একটি উদ্ধৃতি ও উৎসের লিংক থাকবে।",
      all:"সব", searchHadith:"টেক্সট, সংগ্রহ, বর্ণনাকারী বা রেফারেন্স খুঁজুন…",
      searchHistory:"সময়কাল, ঘটনা, স্থান বা ব্যক্তিত্ব খুঁজুন…", searchKnowledge:"ধারণা, অনুশীলন বা বিষয় খুঁজুন…",
      loading:"তথ্য লোড হচ্ছে…", retry:"আবার চেষ্টা করুন", more:"আরও ২০টি নথি দেখান",
      source:"উৎস", sourceLink:"উৎস দেখুন", historyLink:"নিবন্ধের ইতিহাস",
      grade:"মান", gradeUnknown:"উৎসে উল্লেখ নেই", narrator:"বর্ণনাকারী",
      arabic:"আরবি পাঠ", translation:"অনুবাদ", noTranslation:"এই ভাষায় অনুবাদ নেই।",
      hadithReady:"হাদিস লোড হয়েছে", historyReady:"ইতিহাসের নথি লোড হয়েছে", knowledgeReady:"জ্ঞানভিত্তিক নথি লোড হয়েছে",
      sourceNote:"ইতিহাস ও শিক্ষামূলক নথিগুলো Wikimedia বিশ্বকোষের সংক্ষিপ্তসার। মূল উৎসসহ পড়ুন; এগুলো গবেষণা বা ধর্মীয় পর্যালোচনার বিকল্প নয়।",
      wikiCredit:"Islam Museum · প্রকাশিত তথ্য · ডেটা CC0 1.0, লেখা CC BY-SA 4.0। সূত্র দেখতে প্রতিটি তথ্য খুলুন। · metadata CC0 1.0; text CC BY-SA 4.0.",
      startQuiz:"১০টি প্রশ্ন শুরু করুন", next:"পরের প্রশ্ন", restart:"আবার শুরু করুন", choose:"সঠিক উত্তরটি বেছে নিন।",
      question:"এই অংশে কোন বিষয়টি বর্ণনা করা হয়েছে?", correct:"সঠিক উত্তর।", incorrect:"এটি সঠিক উত্তর নয়।",
      explanation:"ব্যাখ্যা ও উৎস", finish:"কুইজ শেষ", score:"আপনার স্কোর", of:"এর মধ্যে", noData:"এখনও কোনো নথি লোড হয়নি।",
      languageFallback:"এই ভাষায় উৎসে পর্যাপ্ত ফল পাওয়া যায়নি। অতিরিক্ত নথিতে মূল ভাষা দেখানো হবে।",
      loadingHadith:"পুনর্ব্যবহারযোগ্য সংগ্রহ লোড হচ্ছে…", loadingHistory:"ইতিহাসের উৎস খোঁজা হচ্ছে…",
      loadingKnowledge:"জ্ঞানভিত্তিক নথি খোঁজা হচ্ছে…", quizCount:"প্রশ্ন উপলভ্য",
      category:"বিষয়", filterAll:"সব বিষয়", difficulty:"উদ্ধৃতির দৈর্ঘ্য",
      short:"ছোট", medium:"মাঝারি", long:"বিস্তারিত", attribution:"স্বীকৃতি",
      hadithLicence:"শুধু সেই উৎসের পাঠ ব্যবহার করা হচ্ছে যেগুলো পুনর্বিতরণের স্পষ্ট অনুমতি দেয়। লাইসেন্স ও স্বীকৃতি প্রতিটি কার্ডে দেখানো হয়।",
      retryError:"উৎস সাড়া দেয়নি। কোনো কাল্পনিক নথি যোগ করা হয়নি।"
    }
  };

  const wikiQueries = {
    history: {
      fr:["histoire de l islam","califat islamique","civilisation islamique","dynasties musulmanes","monde musulman médiéval"],
      en:["Islamic history","history of Islam","Islamic caliphate","Islamic civilization","Muslim dynasties"],
      es:["historia del islam","califato islámico","civilización islámica","dinastías musulmanas","mundo musulmán medieval"],
      de:["islamische Geschichte","islamisches Kalifat","islamische Zivilisation","muslimische Dynastien","islamische Weltgeschichte"],
      pt:["história do islã","califado islâmico","civilização islâmica","dinastias muçulmanas","mundo muçulmano medieval"],
      tr:["İslam tarihi","İslam halifeliği","İslam medeniyeti","Müslüman hanedanları","Orta Çağ İslam dünyası"],
      id:["sejarah Islam","kekhalifahan Islam","peradaban Islam","dinasti Muslim","dunia Islam abad pertengahan"],
      ur:["اسلامی تاریخ","اسلامی خلافت","اسلامی تہذیب","مسلم سلطنتیں","قرون وسطیٰ کی اسلامی دنیا"],
      bn:["ইসলামের ইতিহাস","ইসলামি খেলাফত","ইসলামি সভ্যতা","মুসলিম রাজবংশ","মধ্যযুগের মুসলিম বিশ্ব"]
    },
    knowledge: {
      fr:["islam théologie","jurisprudence islamique","Coran et hadith","prière islamique","éthique islamique"],
      en:["Islamic theology","Islamic jurisprudence","Quran and Hadith","Islamic prayer","Islamic ethics"],
      es:["teología islámica","jurisprudencia islámica","Corán y hadiz","oración islámica","ética islámica"],
      de:["islamische Theologie","islamisches Recht","Koran und Hadith","islamisches Gebet","islamische Ethik"],
      pt:["teologia islâmica","jurisprudência islâmica","Alcorão e hadith","oração islâmica","ética islâmica"],
      tr:["İslam teolojisi","İslam hukuku","Kur'an ve hadis","İslam namazı","İslam ahlakı"],
      id:["teologi Islam","fikih Islam","Al-Qur'an dan hadis","salat Islam","etika Islam"],
      ur:["اسلامی عقائد","اسلامی فقہ","قرآن اور حدیث","اسلامی نماز","اسلامی اخلاق"],
      bn:["ইসলামি ধর্মতত্ত্ব","ইসলামি ফিকহ","কুরআন ও হাদিস","ইসলামি নামাজ","ইসলামি নৈতিকতা"]
    }
  };

  const state = {
    locale:"fr",
    hadiths:[],
    history:[],
    knowledge:[],
    quiz:[],
    visible:{hadiths:PAGE_SIZE,history:PAGE_SIZE,knowledge:PAGE_SIZE},
    requestId:0,
    quizSession:[],
    quizIndex:0,
    quizScore:0,
    quizAnswered:false
  };

  const $ = (selector) => document.querySelector(selector);
  const el = (tag, cls, content) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (content !== undefined && content !== null) node.textContent = String(content);
    return node;
  };
  const t = (key) => (copy[state.locale] || copy.en)[key] || copy.en[key] || key;
  const safe = (value) => String(value || "").trim();
  const unique = (items) => Array.from(new Map(items.map(item => [String(item.id || item.pageid || item.slug || item.url), item])).values());

  function setTextLabels() {
    const nav = {
      "#hadiths":t("navHadiths"),
      "#histoire":t("navHistory"),
      "#connaissances":t("navKnowledge"),
      "#quiz":t("navQuiz")
    };
    Object.keys(nav).forEach(href => {
      const link = document.querySelector('nav.nav a[href="' + href + '"]');
      if (link) link.textContent = nav[href];
    });

    const setSection = (id, title, description, placeholder) => {
      const section = $("#" + id);
      if (!section) return;
      const heading = section.querySelector("h2");
      const intro = section.querySelector(":scope > p");
      const input = section.querySelector('input[type="search"]');
      if (heading) heading.textContent = title;
      if (intro) intro.textContent = description;
      if (input) input.placeholder = placeholder;
    };
    setSection("hadiths", t("hadiths"), t("hadithDesc"), t("searchHadith"));
    setSection("histoire", t("history"), t("historyDesc"), t("searchHistory"));
    setSection("connaissances", t("knowledge"), t("knowledgeDesc"), t("searchKnowledge"));
    setSection("quiz", t("quiz"), t("quizDesc"), t("choose"));

    const note = $("#histoire .catalog-note");
    if (note) note.textContent = t("sourceNote");

    const hadithIntro = $("#hadiths .catalog-note");
    if (hadithIntro) hadithIntro.textContent = t("hadithLicence");

    const quizSelects = $("#quiz") ? $("#quiz").querySelectorAll("select") : [];
    if (quizSelects[0]) {
      const current = quizSelects[0].value;
      quizSelects[0].innerHTML = "";
      addOption(quizSelects[0], "", t("filterAll"));
      ["Coran","Hadith","Jurisprudence","Pratiques","Théologie","Histoire","Autres"].forEach((value,i) =>
        addOption(quizSelects[0], ["all","quran","hadith","law","practice","theology","history","other"][i+1] || value, value)
      );
      quizSelects[0].value = current || "";
    }
    if (quizSelects[1]) {
      quizSelects[1].innerHTML = "";
      addOption(quizSelects[1], "", t("filterAll"));
      addOption(quizSelects[1], "short", t("short"));
      addOption(quizSelects[1], "medium", t("medium"));
      addOption(quizSelects[1], "long", t("long"));
    }
  }

  function addOption(select, value, label) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.append(option);
  }

  function setStatus(id, message, error) {
    const target = $("#" + id);
    if (!target) return;
    target.textContent = message;
    target.style.color = error ? "#e4a6a6" : "";
  }

  function retryButton(parent, callback) {
    const button = el("button", "btn", t("retry"));
    button.type = "button";
    button.addEventListener("click", callback);
    parent.append(button);
  }

  function classifyHistory(item) {
    const text = (item.title + " " + item.extract).toLocaleLowerCase();
    if (/caliph|califat|dynast|empire|sultan|kingdom|royaume|emirat|emirate|khilafat|ottoman|abbasid|umayyad|fatimid|seljuk|mamluk/.test(text)) return "history";
    if (/mosque|masjid|mosquée|city|ville|medina|médine|baghdad|damascus|cairo|córdoba|cordoba|constantinople|istanbul|place|architecture/.test(text)) return "places";
    if (/battle|war|conquest|revolt|rebellion|treaty|bataille|guerre|conquête|traité|migration|hijra|hégire/.test(text)) return "events";
    if (/scholar|philosopher|scientist|poet|jurist|historian|érudit|philosophe|scientifique|poète|juriste|historien|ibn |al-/.test(text)) return "people";
    return "civilization";
  }

  function classifyKnowledge(item) {
    const text = (item.title + " " + item.extract).toLocaleLowerCase();
    if (/quran|coran|qur'an|surah|sourate|tafsir|mushaf|tajwid/.test(text)) return "quran";
    if (/hadith|hadîth|sunnah|sunna|isnad|matn|muhaddith/.test(text)) return "hadith";
    if (/fiqh|jurisprud|sharia|charia|fatwa|madhhab|madhab|law/.test(text)) return "law";
    if (/prayer|salah|salat|namaz|fasting|ramadan|zakat|hajj|pilgrimage|prière|jeûne|aumône/.test(text)) return "practice";
    if (/theology|aqidah|creed|kalām|kalam|belief|tawhid|monotheism|théologie|croyance/.test(text)) return "theology";
    if (/ethic|morality|charity|family|sufism|sufi|ethique|éthique|soufi/.test(text)) return "ethics";
    return "other";
  }

  const categoryLabels = {
    fr:{all:"Tous les thèmes",history:"Dynasties et États",places:"Lieux et monuments",events:"Événements",people:"Personnalités",civilization:"Sociétés et civilisations",quran:"Coran",hadith:"Hadith",law:"Jurisprudence",practice:"Pratiques",theology:"Théologie",ethics:"Éthique",other:"Autres"},
    en:{all:"All topics",history:"Dynasties and states",places:"Places and monuments",events:"Events",people:"Figures",civilization:"Societies and civilizations",quran:"Quran",hadith:"Hadith",law:"Jurisprudence",practice:"Practices",theology:"Theology",ethics:"Ethics",other:"Other"}
  };
  function categoryLabel(key) {
    const localized = categoryLabels[state.locale] || categoryLabels.en;
    return localized[key] || categoryLabels.en[key] || key;
  }

  function fillLibraryFilter(kind) {
    const section = $("#" + (kind === "history" ? "histoire" : kind === "knowledge" ? "connaissances" : "hadiths"));
    if (!section) return;
    const select = section.querySelector("select");
    if (!select) return;
    const previous = select.value;
    select.innerHTML = "";
    addOption(select, "", t("all"));
    if (kind === "history") {
      ["history","places","events","people","civilization"].forEach(key => addOption(select,key,categoryLabel(key)));
    } else if (kind === "knowledge") {
      ["quran","hadith","law","practice","theology","ethics","other"].forEach(key => addOption(select,key,categoryLabel(key)));
    } else {
      const books = Array.from(new Map(state.hadiths.map(h => {
        const book = h.book || {};
        return [book.key || book.name || "unknown", {key:book.key || book.name || "unknown",name:book.name || book.key || "Collection non précisée"}];
      })).values());
      books.sort((a,b)=>a.name.localeCompare(b.name));
      books.forEach(book => addOption(select,book.key,book.name));
    }
    select.value = previous;
  }

  async function fetchHadithPage(page, lang) {
    const params = new URLSearchParams({
      source:"fawazahmed0,hadithkg",
      available:"true",
      versions:"primary",
      per_page:"100",
      page:String(page),
      lang:lang + ",en",
      include:"translations,categories"
    });
    const response = await fetch(HADITHUB + "/hadiths?" + params.toString(), {headers:{Accept:"application/json"}});
    if (!response.ok) throw new Error("HaditHub HTTP " + response.status);
    const payload = await response.json();
    if (payload && payload.error) throw new Error(payload.error.message || "Réponse HaditHub invalide");
    return payload;
  }

  function getHadithText(h, lang) {
    const translations = Array.isArray(h.translations) ? h.translations : [];
    const selected = translations.find(item => item && item.locale === lang && item.available && item.text);
    const english = translations.find(item => item && item.locale === "en" && item.available && item.text);
    return selected || english || null;
  }

  async function loadHadiths(lang, requestId) {
    setStatus("hadiths-status", t("loadingHadith"));
    try {
      const first = await fetchHadithPage(1, lang);
      if (requestId !== state.requestId) return;
      let rows = Array.isArray(first.data) ? first.data.slice() : [];
      const meta = first.meta || {};
      const pages = Math.min(5, Number(meta.last_page) || 5);
      const pageRequests = [];
      for (let page = 2; page <= pages; page++) pageRequests.push(fetchHadithPage(page, lang));
      const extra = await Promise.all(pageRequests);
      extra.forEach(payload => { if (Array.isArray(payload.data)) rows = rows.concat(payload.data); });
      state.hadiths = unique(rows).slice(0, MAX);
      if (requestId !== state.requestId) return;
      if (!state.hadiths.length) throw new Error("Aucun hadith disponible dans les corpus sélectionnés");
      fillLibraryFilter("hadiths");
      renderLibrary("hadiths");
      const total = state.hadiths.length;
      const counter = $("#hadiths-count");
      if (counter) counter.textContent = total + " / 500";
      const attr = Array.isArray(meta.attribution) ? meta.attribution : [];
      const credit = attr.map(a => [a.text,a.license].filter(Boolean).join(" · ")).filter(Boolean).join(" | ");
      setStatus("hadiths-status", total + " " + t("hadithReady") + ". " + (credit || "HaditHub · sources réutilisables"));
      if (total < MAX) setStatus("hadiths-status", total + " " + t("hadithReady") + ". " + t("retryError"));
    } catch (error) {
      if (requestId !== state.requestId) return;
      const status = $("#hadiths-status");
      if (status) {
        status.textContent = t("retryError") + " (" + error.message + "). ";
        retryButton(status, () => loadHadiths(lang, state.requestId));
      }
      const counter = $("#hadiths-count");
      if (counter) counter.textContent = state.hadiths.length + " / 500";
    }
  }

  let wikiRequestQueue = Promise.resolve();

  async function throttledWikiFetch(url) {
    const previous = wikiRequestQueue;
    let unlock;
    wikiRequestQueue = new Promise(resolve => { unlock = resolve; });
    await previous;
    try {
      for (let attempt=0;attempt<4;attempt++) {
        await new Promise(resolve => window.setTimeout(resolve,220));
        const response = await fetch(url,{headers:{Accept:"application/json"}});
        if ((response.status === 429 || response.status === 503) && attempt < 3) {
          await new Promise(resolve => window.setTimeout(resolve,1500 * Math.pow(2,attempt)));
          continue;
        }
        return response;
      }
    } finally {
      unlock();
    }
  }

  async function fetchWikiQuery(lang, query) {
    const searchParams = new URLSearchParams({
      action:"query",
      generator:"search",
      gsrsearch:query,
      gsrnamespace:"0",
      gsrlimit:"100",
      prop:"info",
      inprop:"url",
      format:"json",
      formatversion:"2",
      origin:"*"
    });
    const searchResponse = await throttledWikiFetch("https://" + lang + ".wikipedia.org/w/api.php?" + searchParams.toString());
    if (!searchResponse || !searchResponse.ok) throw new Error("Wikimedia search HTTP " + (searchResponse && searchResponse.status));
    const searchPayload = await searchResponse.json();
    const rawPages = searchPayload && searchPayload.query && searchPayload.query.pages;
    const pages = Array.isArray(rawPages) ? rawPages : (rawPages ? Object.values(rawPages) : []);
    const details = new Map();
    const batches = [];
    for (let i=0;i<pages.length;i+=20) batches.push(pages.slice(i,i+20));

    for (const batch of batches) {
      const params = new URLSearchParams({
        action:"query",
        pageids:batch.map(page => page.pageid).join("|"),
        prop:"extracts",
        exintro:"1",
        explaintext:"1",
        exchars:"650",
        format:"json",
        formatversion:"2",
        origin:"*"
      });
      const response = await throttledWikiFetch("https://" + lang + ".wikipedia.org/w/api.php?" + params.toString());
      if (!response || !response.ok) throw new Error("Wikimedia extracts HTTP " + (response && response.status));
      const payload = await response.json();
      const rows = payload && payload.query && payload.query.pages;
      (Array.isArray(rows) ? rows : (rows ? Object.values(rows) : [])).forEach(page => details.set(page.pageid,page));
    }

    return pages.map(page => ({...page,...(details.get(page.pageid) || {})}));
  }

  function isRelevantWiki(item, kind) {
    const normalizeText = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
    const title = normalizeText(item.title);
    const body = normalizeText(item.extract);
    const combined = title + " " + body;
    const expressions = kind === "history"
      ? /\b(islam|muslim|muhammad|mohammed|caliph|califat|calife|umayyad|abbasid|fatimid|ottoman|seljuk|mamluk|sultan|mosque|masjid|hijra|hegira|medina|mecca|arab|quran|coran|hadith|prophet|sunni|shia|chiite|sufi|soufi|islamique|musulman|musulmane|musulmans|mamelouk|dynastie|madhhab)\b/g
      : /\b(islam|muslim|quran|coran|surah|sourate|hadith|sunnah|sunna|prayer|salat|salah|namaz|fasting|ramadan|zakat|hajj|pilgrimage|fiqh|sharia|charia|jurisprud|tafsir|tajwid|aqidah|creed|theology|theologie|ethic|ethique|islamique|musulman|musulmane|musulmans|wudu|ablution|imam|madhhab|hanafi|maliki|shafii|hanbali)\b/g;
    const titleExpression = kind === "history"
      ? /\b(islam|muslim|muhammad|mohammed|caliph|califat|umayyad|abbasid|fatimid|ottoman|seljuk|mamluk|sultan|mosque|masjid|hijra|medina|mecca|islamique|musulman|mamelouk|dynastie)\b/
      : /\b(islam|quran|coran|hadith|sunnah|fiqh|sharia|charia|prayer|salat|ramadan|zakat|hajj|tafsir|tajwid|aqidah|imam|hanafi|maliki|shafii|hanbali|ethique|theologie)\b/;
    const matches = combined.match(expressions) || [];
    return titleExpression.test(title) || matches.length >= 2;
  }

  async function fetchMuseumLibrary(kind, lang, requestId) {
    const apiClass = kind === "history" ? "event" : "concept";
    const indexResponse = await fetch("https://api.islam.museum/api/v1/" + apiClass + "/index.json",{headers:{Accept:"application/json"}});
    if (!indexResponse.ok) throw new Error("Islam Museum index HTTP " + indexResponse.status);
    const index = await indexResponse.json();
    const shards = Array.isArray(index.shards) ? index.shards : [];
    if (requestId !== state.requestId) return {items:[],sourceLang:lang};
    const preferred = ["fr","en","es","de","pt","tr","id","ur","bn"].includes(lang) ? lang : "en";
    const safeEventPattern = /(massacre|assassin|assassinat|execution|exécution|tuerie|meurtre|murder|killing|battle|bataille|war\b|guerre|siege|siège|révolte|revolt|rebellion|insurrection|conquest|conquête|invasion|raid\b|campaign|expédition militaire)/i;
    const items = [];
    const seen = new Set();
    for (let offset=0;offset<shards.length && items.length<MAX;offset+=4) {
      const batch = await Promise.all(shards.slice(offset,offset+4).map(async shard => {
        const response = await fetch("https://api.islam.museum" + shard.href,{headers:{Accept:"application/json"}});
        if (!response.ok) throw new Error("Islam Museum shard HTTP " + response.status);
        const payload = await response.json();
        return Array.isArray(payload.items) ? payload.items : [];
      }));
      if (requestId !== state.requestId) return {items:[],sourceLang:lang};
      for (const raw of batch.flat()) {
        if (raw.status !== "published" || !raw.id || seen.has(raw.id)) continue;
        const title = raw.label && (raw.label[preferred] || raw.label.en || raw.label.fr);
        const extract = raw.summary && (raw.summary[preferred] || raw.summary.en || raw.summary.fr);
        if (!title || !extract || extract.trim().length < 70) continue;
        if (kind === "history" && safeEventPattern.test(title + " " + extract)) continue;
        seen.add(raw.id);
        const [entityClass, slug] = raw.id.split("/");
        if (!entityClass || !slug) continue;
        items.push({
          id:raw.id,
          pageid:raw.id,
          title:title,
          extract:extract.replace(/\s*\{cite:[^}]+\}/g,"").replace(/\s+/g," ").trim().slice(0,1100),
          url:"https://api.islam.museum/api/v1/" + entityClass + "/" + slug + ".json",
          historyUrl:"",
          sourceLanguage:(raw.label && raw.label[preferred] && raw.summary && raw.summary[preferred]) ? preferred : (raw.label && raw.label.en && raw.summary && raw.summary.en ? "en" : "fr"),
          kind:kind,
          category:kind === "history" ? classifyHistory({title:title,extract:extract}) : classifyKnowledge({title:title,extract:extract})
        });
        if (items.length >= MAX) break;
      }
    }
    return {items:items,sourceLang:preferred};
  }

  function createSourceLinks(item) {
    const links = el("div","catalog-links");
    const source = el("a","",t("sourceLink"));
    source.href = item.url;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    links.append(source);

    const dataLicence = el("a","","Metadata · CC0 1.0");
    dataLicence.href = "https://creativecommons.org/publicdomain/zero/1.0/";
    dataLicence.target = "_blank";
    dataLicence.rel = "noopener noreferrer";
    links.append(dataLicence);

    const textLicence = el("a","","Text · CC BY-SA 4.0");
    textLicence.href = "https://creativecommons.org/licenses/by-sa/4.0/";
    textLicence.target = "_blank";
    textLicence.rel = "noopener noreferrer";
    links.append(textLicence);
    return links;
  }

  function renderWikiCard(item, kind) {
    const card = el("article","card catalogue-entry");
    const heading = el("h3","",item.title);
    const excerpt = el("p","catalogue-extract",item.extract);
    const meta = el("p","status catalogue-meta-line",
      categoryLabel(item.category) + " · " + (item.sourceLanguage || state.locale).toUpperCase() + " · Islam Museum"
    );
    card.append(heading,excerpt,meta,createSourceLinks(item));
    return card;
  }

  function renderHadithCard(h) {
    const card = el("article","card catalogue-entry hadith-entry");
    const book = h.book || {};
    const title = safe(book.name) || safe(h.source && h.source.name) || "Hadith";
    const reference = safe(book.ref) || safe(h.source && h.source.ref) || safe(h.slug) || String(h.id || "");
    card.append(el("h3","",title + (reference ? " · " + reference : "")));

    if (h.text_ar || h.matn_ar) {
      const arabic = el("p","hadith-arabic",h.text_ar || h.matn_ar);
      arabic.lang = "ar";
      arabic.dir = "rtl";
      card.append(el("strong","",t("arabic")),arabic);
    }

    const translation = getHadithText(h,state.locale);
    if (translation && translation.text) {
      card.append(el("strong","",t("translation") + " (" + translation.locale.toUpperCase() + ")"));
      card.append(el("p","catalogue-extract",translation.text));
      if (translation.attribution) card.append(el("p","status",translation.attribution));
    } else if (!h.text_ar && !h.matn_ar) {
      card.append(el("p","status",t("noTranslation")));
    }

    const grade = h.grade && (h.grade.text || h.grade.level) || t("gradeUnknown");
    card.append(el("p","status",t("grade") + " : " + grade));
    if (h.narrator) card.append(el("p","status",t("narrator") + " : " + h.narrator));

    const source = h.source || {};
    const license = safe(source.license) || "Voir la source";
    const licenseUrl = source.license_url || (license.toLowerCase().includes("cc by") ? "https://creativecommons.org/licenses/by/4.0/" : "https://unlicense.org/");
    card.append(el("p","status",t("source") + " : " + (source.name || title) + " · " + license));
    const links = el("div","catalog-links");
    const sourceLink = el("a","",t("sourceLink"));
    sourceLink.href = source.url || h.url || "https://hadithub.com/";
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener noreferrer";
    links.append(sourceLink);
    const licenceLink = el("a","",t("attribution") + " / licence");
    licenceLink.href = licenseUrl;
    licenceLink.target = "_blank";
    licenceLink.rel = "noopener noreferrer";
    links.append(licenceLink);
    card.append(links);
    return card;
  }

  function renderLibrary(kind) {
    const sectionId = kind === "history" ? "histoire" : kind === "knowledge" ? "connaissances" : "hadiths";
    const section = $("#" + sectionId);
    const host = $("#" + kind + "-results");
    if (!section || !host) return;

    const input = section.querySelector('input[type="search"]');
    const select = section.querySelector("select");
    const query = safe(input && input.value).toLocaleLowerCase();
    const filter = safe(select && select.value);
    const data = state[kind] || [];
    const filtered = data.filter(item => {
      const hay = kind === "hadiths"
        ? [item.text_ar,item.matn_ar,item.narrator,item.slug,item.source && item.source.name,item.book && item.book.name,item.book && item.book.ref,item.grade && item.grade.text].join(" ")
        : [item.title,item.extract].join(" ");
      const categoryMatch = !filter || (kind === "hadiths"
        ? String(item.book && (item.book.key || item.book.name) || "unknown") === filter
        : item.category === filter);
      return categoryMatch && (!query || String(hay).toLocaleLowerCase().includes(query));
    });

    host.innerHTML = "";
    const visible = state.visible[kind] || PAGE_SIZE;
    filtered.slice(0,visible).forEach(item => {
      host.append(kind === "hadiths" ? renderHadithCard(item) : renderWikiCard(item,kind));
    });

    if (filtered.length > visible) {
      const more = el("button","btn",t("more"));
      more.type = "button";
      more.addEventListener("click",() => {
        state.visible[kind] = visible + PAGE_SIZE;
        renderLibrary(kind);
      });
      host.append(more);
    }
    if (!filtered.length) host.append(el("p","status",t("noData")));
  }

  function attachLibraryControls() {
    ["hadiths","history","knowledge"].forEach(kind => {
      const sectionId = kind === "history" ? "histoire" : kind === "knowledge" ? "connaissances" : "hadiths";
      const section = $("#" + sectionId);
      if (!section) return;
      const input = section.querySelector('input[type="search"]');
      const select = section.querySelector("select");
      if (input) input.addEventListener("input",() => {state.visible[kind]=PAGE_SIZE;renderLibrary(kind);});
      if (select) select.addEventListener("change",() => {state.visible[kind]=PAGE_SIZE;renderLibrary(kind);});
    });
  }

  function quizCategory(item) {
    const key = item.category || "other";
    return key;
  }

  function quizLevel(item,index) {
    const length = safe(item.extract).length;
    if (length < 240) return "short";
    if (length < 440) return "medium";
    return "long";
  }

  function buildQuizBank() {
    const sourceItems = state.knowledge.length >= MAX
      ? state.knowledge.slice(0,MAX)
      : state.knowledge.concat(state.history).slice(0,MAX);
    state.quiz = sourceItems.map((item,index) => {
      const options = [];
      options.push(item.title);
      const offsets = [13,37,79,131,197];
      offsets.forEach(offset => {
        const candidate = sourceItems[(index + offset) % sourceItems.length];
        if (candidate && candidate.title !== item.title && !options.includes(candidate.title) && options.length < 4) {
          options.push(candidate.title);
        }
      });
      while (options.length < 4 && sourceItems.length > 1) {
        const candidate = sourceItems[(index + options.length + 1) % sourceItems.length];
        if (!options.includes(candidate.title)) options.push(candidate.title);
        else break;
      }
      return {
        id:"quiz-" + item.id,
        prompt:t("question"),
        excerpt:item.extract,
        answer:item.title,
        options:options,
        category:quizCategory(item),
        level:quizLevel(item,index),
        source:item.url,
        sourceTitle:item.title
      };
    }).filter(question => question.options.length === 4);
    const counter = $("#quiz-count");
    if (counter) counter.textContent = state.quiz.length + " / 500 " + t("quizCount");
    const selects = $("#quiz") ? $("#quiz").querySelectorAll("select") : [];
    if (selects[0]) {
      const selected = selects[0].value;
      selects[0].innerHTML = "";
      addOption(selects[0],"",t("filterAll"));
      ["quran","hadith","law","practice","theology","history","ethics","other"].forEach(key => addOption(selects[0],key,categoryLabel(key)));
      selects[0].value = selected;
    }
    if (selects[1]) {
      const selected = selects[1].value;
      selects[1].innerHTML = "";
      addOption(selects[1],"",t("filterAll"));
      addOption(selects[1],"short",t("short"));
      addOption(selects[1],"medium",t("medium"));
      addOption(selects[1],"long",t("long"));
      selects[1].value = selected;
    }
    renderQuizIntro();
  }

  function shuffle(items) {
    const result = items.slice();
    for (let i=result.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [result[i],result[j]] = [result[j],result[i]];
    }
    return result;
  }

  function renderQuizIntro() {
    const host = $("#quiz-results");
    if (!host) return;
    host.innerHTML = "";
    const summary = el("p","status",state.quiz.length + " / 500 " + t("quizCount") + ". " + t("sourceNote"));
    const start = el("button","btn",t("startQuiz"));
    start.type = "button";
    start.disabled = state.quiz.length === 0;
    start.addEventListener("click",startQuiz);
    const session = el("div","quiz-session");
    session.id = "alnour-quiz-session";
    host.append(summary,start,session);
  }

  function filteredQuizBank() {
    const selects = $("#quiz") ? $("#quiz").querySelectorAll("select") : [];
    const category = selects[0] ? selects[0].value : "";
    const level = selects[1] ? selects[1].value : "";
    return state.quiz.filter(item => (!category || item.category === category) && (!level || item.level === level));
  }

  function startQuiz() {
    const pool = filteredQuizBank();
    state.quizSession = shuffle(pool).slice(0,10);
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const host = $("#alnour-quiz-session");
    if (!host) return;
    host.innerHTML = "";
    const question = state.quizSession[state.quizIndex];
    if (!question) {
      host.append(el("h3","",t("finish")));
      host.append(el("p","",t("score") + " : " + state.quizScore + " " + t("of") + " " + state.quizSession.length));
      const again = el("button","btn",t("restart"));
      again.type = "button";
      again.addEventListener("click",startQuiz);
      host.append(again);
      return;
    }

    host.append(el("p","status",(state.quizIndex + 1) + " / " + state.quizSession.length));
    host.append(el("h3","",question.prompt));
    host.append(el("p","quiz-excerpt",question.excerpt));
    host.append(el("p","status",categoryLabel(question.category) + " · " + t(question.level)));
    const options = el("div","quiz-options");
    shuffle(question.options).forEach(option => {
      const button = el("button","btn quiz-option",option);
      button.type = "button";
      button.addEventListener("click",() => answerQuiz(option,question,options,host));
      options.append(button);
    });
    host.append(options);
  }

  function answerQuiz(answer,question,options,host) {
    if (state.quizAnswered) return;
    state.quizAnswered = true;
    const isCorrect = answer === question.answer;
    if (isCorrect) state.quizScore += 1;
    options.querySelectorAll("button").forEach(button => {
      button.disabled = true;
      if (button.textContent === question.answer) button.setAttribute("aria-label",button.textContent + " — " + t("correct"));
      if (button.textContent === answer && !isCorrect) button.setAttribute("aria-label",button.textContent + " — " + t("incorrect"));
    });
    const feedback = el("p","quiz-feedback",isCorrect ? t("correct") : t("incorrect") + " " + question.answer);
    feedback.setAttribute("role","status");
    host.append(feedback);
    host.append(el("h4","",t("explanation")));
    host.append(el("p","",question.excerpt));
    const source = el("a","",question.sourceTitle);
    source.href = question.source;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    host.append(source);
    const next = el("button","btn",state.quizIndex + 1 < state.quizSession.length ? t("next") : t("finish"));
    next.type = "button";
    next.addEventListener("click",() => {
      state.quizIndex += 1;
      state.quizAnswered = false;
      renderQuizQuestion();
    });
    host.append(next);
  }

  function attachQuizFilters() {
    const selects = $("#quiz") ? $("#quiz").querySelectorAll("select") : [];
    selects.forEach(select => select.addEventListener("change",renderQuizIntro));
  }

  function writeCache() {
    try {
      localStorage.setItem(CACHE_KEY,JSON.stringify({
        savedAt:Date.now(),
        locale:state.locale,
        hadiths:state.hadiths,
        history:state.history,
        knowledge:state.knowledge
      }));
    } catch (error) {
      console.warn("AL NOUR: cache locale indisponible",error);
    }
  }

  function readCache(lang) {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (cached && cached.locale === lang && Date.now() - cached.savedAt < CACHE_TTL) return cached;
    } catch (error) {
      console.warn("AL NOUR: lecture cache impossible",error);
    }
    return null;
  }

  async function loadWikis(kind,lang,requestId) {
    const statusId = kind === "history" ? "histoire-status" : "connaissances-status";
    setStatus(statusId,kind === "history" ? t("loadingHistory") : t("loadingKnowledge"));
    try {
      const result = await fetchMuseumLibrary(kind,lang,requestId);
      if (requestId !== state.requestId) return;
      state[kind] = result.items;
      const countId = kind === "history" ? "histoire-count" : "connaissances-count";
      const counter = $("#" + countId);
      if (counter) counter.textContent = result.items.length + " / 500";
      fillLibraryFilter(kind);
      renderLibrary(kind);
      const key = kind === "history" ? "historyReady" : "knowledgeReady";
      let message = result.items.length + " " + t(key) + ". " + t("wikiCredit");
      if (result.items.length < MAX) message += " " + t("languageFallback");
      setStatus(statusId,message);
    } catch (error) {
      if (requestId !== state.requestId) return;
      const status = $("#" + statusId);
      if (status) {
        status.textContent = t("retryError") + " (" + error.message + "). ";
        retryButton(status,() => loadWikis(kind,lang,state.requestId));
      }
    }
  }

  async function reloadAll() {
    state.locale = $("#lang") && WIKI_LANGS.includes($("#lang").value) ? $("#lang").value : "fr";
    state.requestId += 1;
    const requestId = state.requestId;
    state.visible = {hadiths:PAGE_SIZE,history:PAGE_SIZE,knowledge:PAGE_SIZE};
    setTextLabels();

    const cache = readCache(state.locale);
    if (cache && cache.hadiths && cache.history && cache.knowledge) {
      state.hadiths = cache.hadiths;
      state.history = cache.history;
      state.knowledge = cache.knowledge;
      fillLibraryFilter("hadiths");
      fillLibraryFilter("history");
      fillLibraryFilter("knowledge");
      renderLibrary("hadiths");
      renderLibrary("history");
      renderLibrary("knowledge");
      setStatus("hadiths-status",state.hadiths.length + " " + t("hadithReady") + " · cache locale");
      setStatus("histoire-status",state.history.length + " " + t("historyReady") + " · " + t("wikiCredit"));
      setStatus("connaissances-status",state.knowledge.length + " " + t("knowledgeReady") + " · " + t("wikiCredit"));
      if ($("#hadiths-count")) $("#hadiths-count").textContent = state.hadiths.length + " / 500";
      if ($("#histoire-count")) $("#histoire-count").textContent = state.history.length + " / 500";
      if ($("#connaissances-count")) $("#connaissances-count").textContent = state.knowledge.length + " / 500";
      buildQuizBank();
      return;
    }

    state.hadiths = [];
    state.history = [];
    state.knowledge = [];
    state.quiz = [];
    if ($("#hadiths-results")) $("#hadiths-results").innerHTML = "";
    if ($("#histoire-results")) $("#histoire-results").innerHTML = "";
    if ($("#connaissances-results")) $("#connaissances-results").innerHTML = "";
    if ($("#quiz-results")) $("#quiz-results").innerHTML = "";

    await Promise.all([
      loadHadiths(state.locale,requestId),
      loadWikis("history",state.locale,requestId),
      loadWikis("knowledge",state.locale,requestId)
    ]);
    if (requestId !== state.requestId) return;
    buildQuizBank();
    if (state.hadiths.length && state.history.length && state.knowledge.length) writeCache();
  }

  function injectStyle() {
    if ($("#alnour-catalogue-style")) return;
    const style = el("style");
    style.id = "alnour-catalogue-style";
    style.textContent =
      ".catalogue-entry{margin:0 0 10px;text-align:start;overflow-wrap:anywhere}" +
      ".catalogue-entry h3{margin:0 0 10px;color:var(--gold)}" +
      ".catalogue-extract{white-space:pre-wrap;line-height:1.75}" +
      ".catalogue-meta-line{font-size:.88rem}" +
      ".catalog-links{display:flex;flex-wrap:wrap;gap:14px;margin-top:12px}" +
      ".catalog-links a{color:var(--gold);text-underline-offset:3px}" +
      ".hadith-arabic{font-family:serif;font-size:1.6rem;line-height:2.1;text-align:right;direction:rtl;margin:10px 0}" +
      ".quiz-session{margin-top:16px;padding:18px;border:1px solid var(--line);border-radius:16px;background:rgba(0,0,0,.08)}" +
      ".quiz-excerpt{padding:14px;border-left:3px solid var(--gold);background:rgba(216,182,106,.08);border-radius:8px}" +
      ".quiz-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin:14px 0}" +
      ".quiz-option{text-align:start;white-space:normal;border-radius:12px}" +
      ".quiz-option:disabled{opacity:.7;cursor:default}" +
      ".quiz-feedback{font-weight:700;color:var(--gold)}" +
      ".catalog-note{margin-top:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;color:var(--muted);font-size:.9rem}";
    document.head.append(style);
  }

  function injectNotes() {
    const hadith = $("#hadiths");
    const history = $("#histoire");
    if (hadith && !hadith.querySelector(".catalog-note")) {
      const note = el("p","catalog-note",t("hadithLicence"));
      const intro = hadith.querySelector(":scope > p");
      if (intro) intro.after(note);
    }
    if (history && !history.querySelector(".catalog-note")) {
      const note = el("p","catalog-note",t("sourceNote"));
      const intro = history.querySelector(":scope > p");
      if (intro) intro.after(note);
    }
  }

  function init() {
    injectStyle();
    injectNotes();
    setTextLabels();
    attachLibraryControls();
    attachQuizFilters();
    const language = $("#lang");
    if (language) language.addEventListener("change",() => {
      window.setTimeout(reloadAll,0);
    });
    reloadAll();
  }

  init();
})();