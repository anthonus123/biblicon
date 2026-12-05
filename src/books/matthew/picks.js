// Pericope -> the Orthodox icons shown for it.
//
// ONE SCENE, MANY ICONS; ONE ICON, ONE PASSAGE. A passage may list several files, and every
// one of them depicts THAT passage's own scene — the Theophany at Ohrid beside the Theophany
// at Langadas beside the Theophany in the Hermitage. The Church has painted these scenes many
// times, and seeing three hands paint the same moment is the point of the gallery.
//
// What a second icon may NOT be: a stand-in. It has to be the same scene as the first, and it
// may not change the passage's tier — a Pantokrator does not go beside a Theophany, and an
// Anastasis does not go beside the myrrhbearers at the tomb, because that is the Church's icon
// OF the Resurrection rather than a picture of Matthew's verses. A passage with no icon of its
// own still gets none: it renders as a plain verse row, tier c.
//
// The first file listed is the primary. It leads the card, and it is the one that carries the
// positioned "Deciphering the Icon" markers; the others each carry their own prose reading.
// No file appears under two passages, and `make check` fails if one does.
//
// Every placement below was checked against the image itself, not its title — see HANDOFF
// Gotchas. Passages absent from this map are deliberate: Orthodox iconography is built on the
// feast cycle, the miracles and the saints, and has no scene-icon for most of the parables and
// teaching passages.
module.exports={
  "genealogy": [
    "File:Victor (iconographer) Tree of Jesse.png",
    "File:Icon with the Virgin of the Tree of Jesse. 1666 (8384481474).jpg",
    "File:Tree of Jesse icon (17 c.).jpg",
  ],
  "annunciation": [
    "USER:icon-nativity",
    "File:031 Nativity of Jesus Icon from Saint Paraskevi Church in Langadas.jpg",
    "File:12 Nativity of Jesus Icon in Assumption of Mary Church in Agios Vasileios.jpg",
    "File:Nativity Icon Panagia Evraidos Church 19 Century.jpg",
  ],
  "magi": [
    "File:Cathedral (Monreale) - North arch of transept - Adoration by the Magi.jpg",
    "File:Cathedral (Monreale) - North arch of transept - Journey of the Magi.jpg",
  ],
  "flight2": [
    "File:Menologion of Basil II - Flight into Egypt.jpg",
    "File:Flight into Egypt Icon Mary Evraida Church Kastoria.jpg",
    "File:Cathedral (Monreale) - South arch of transept - Flight into Egypt.jpg",
    "File:Flight into Egypt (12 Sinai).jpg",
  ],
  "innocents2": [
    "File:Massacre of the Innocents (Ionian, 17th c., Byzantine museum).jpg",
    "File:Menologion of Basil II - Massacre of the Innocents.jpg",
    "File:Detail of the Massacre of the innocents mosaic at Chora (1).jpg",
  ],
  // The return to Nazareth. Paris, BnF grec 74, 11th c. (see the 2026-11-02 HANDOFF block). Set after 2:23, whose Greek runs above it; Joseph's dream
  // on the roof, the Child on Joseph's shoulders (IC XC), the Theotokos (ΜΡ ΘΥ) on the donkey.
  "nativity": [
    "File:Grec 74 fol 5r2.jpg",
  ],
  "forerunner": [
    "File:Christos Prodomo Dionysiou.jpg",
    "File:St John the Baptist Late XVII - Early XVIII Cenury St Mary Blonichka Church, Ohris Icon Gallery.jpg",
  ],
  "theophany": [
    "File:Baptism of Christ, Early XIV Century, St Mary Perivleptos Church, Ohrid Icon Gallery.jpg",
    "File:019 Baptism of Jesus Icon from Saint Paraskevi Church in Langadas.jpg",
    "File:03 Baptism of Christ Icon from Saint Paraskevi Church in Adam.jpg",
    "File:0663Ha. Hermitage Museum (Hall 143). Icon of the Epiphany.jpg",
  ],
  "temptation": [
    "File:Christ's temptation (Monreale).jpg",
    "File:Cathedral (Monreale) - Right wing transept - 2nd Temptation of Christ.jpg",
  ],
  // Wired 2026-11-01. Tokalı (Göreme), 10th c.: Christ on the shore, four haloed fishermen in
  // two boats. The painter puts Peter and Andrew afloat too and leaves Zebedee out; the
  // reading says so. Mark's `fishers` shows the same file.
  "calling": [
    "File:Tokalı Kilise Calling of apostles. Peter and Andrew on the upper boat in 2004 6958.jpg",
  ],
  "multitudes": "File:Iomenos Asthenoun tas apo Poikilon noson.jpg",
  "beatitudes": "File:IkonaZapovediBlazhenGIM.jpg",
  "leper8": "File:Christ cleans leper man.jpg",
  "centurion8": "File:Iomenos Gon Ekatonarchou Dionysiou.jpg",
  "petermen8": "File:Monreale - Jesus heals Simon's mother in law.jpg",
  "storm": "File:Hrist utišava buru na moru, manastir Gračanica.jpg",
  "demoniacs8": [
    "File:Iomenos Daimonizomenous Dionysiou.jpg",
    "File:Mosaic of the exorcism of the Gerasene demoniac from the Basilica of Sant'Apollinare Nuovo.jpg",
  ],
  "paralytic": [
    "File:Christos Iomenos Paralyton Dionysiou.jpg",
    "File:Monreale - healing of paralytic.jpg",
    "File:Healing of the Paralytic 04-17.jpg",
  ],
  "matthew": [
    "File:090 Mathew the Apostle Icon from Saint Paraskevi Church in Langadas.jpg",
    "File:Matthew the Evangelist - icon.jpeg",
  ],
  "jairus": [
    "File:Daughter of the head of synagogue is resurrected by Christ.jpg",
    "File:Raising of Jairus' daughter 03-19.jpg",
    "File:Tokalı Kilise Raising of daughter of Jairus - 2004 6964.jpg",
  ],
  "blind9": "File:Christos Iomenos Typhlon.jpg",
  "mute9": "File:Christos Iomenos Daimonon Takophon Dionysiou.jpg",
  "twelve": [
    "File:Synaxis of the Twelve Apostles by Constantinople master (early 14th c., Pushkin museum).jpg",
    "File:Synaxis of the Twelve Apostles Dimitar Molerov Rila Monastery 1835.jpg",
    "File:The Twelve Apostles, with later gilding, Greek, Late Byzantine, early 1300s, tempera and gold leaf on wood panel - Princeton University Art Museum - DSC06701.jpg",
  ],
  "yoke": "File:Christos Pantokrator Dionysiou.jpg",
  "sabbath": "File:Iomenos xeran echon cheira Dionysiou.jpg",
  "beelzebub12": "File:Iomenos Daimonizomenon Dionysiou.jpg",
  "signjonah12": [
    "File:Prophetes Ionas Ketos Dionysiou.jpg",
    "File:Prophetes Ionas Dionysiou.jpg",
  ],
  "sower": "File:Representation of the Sower's parable.JPEG",
  "beheading": [
    "File:Apotome Agiou Ioannou Prodromou Dionysiou.jpg",
    "File:103 Beheading of Saint John the Baptist Icon from Saint Paraskevi Church in Langadas.jpg",
    "File:19 Beheading of Saint John the Baptist Icon in Assumption of Mary Church in Agios Vasileios.jpg",
  ],
  "feeding5": [
    "File:Evlogesis Pente Arton Dionysiou.jpg",
    "File:Feeding the multitude, Sant'Apollinare Nuovo, Ravenna.jpg",
  ],
  "walking": "File:Monreale - Peter Saved from the Waves.jpg",
  "canaanite": "File:Christos Iomenos Thygatera Xananaias Dionysiou.jpg",
  "feeding4": "File:Monreale - Multiplication of the Loaves and Fishes.jpg",
  // Peribleptos, Ohrid, c. 1295 (Michael Astrapas and Eutychios). Lettered above Christ with
  // Matthew 16:18 in Greek, read at full size 2026-11-01f: …ΕΠΙ ΤΑΥΤΗ ΤΗ ΠΕΤΡΑ ΟΙΚΟΔΟΜΗΣΩ / ΤΗΝ
  // ΕΚΚΛΗΣΙΑΝ… ΚΑΙ ΠΥΛΑΙ ΑΔΟΥ ΟΥ ΚΑΤΙΣΧΥΣΟΥΣΙΝ / ΑΥΤΗΣ. Peter himself is outside this photograph;
  // only a pale arm at the right edge, gripping a building's gable, belongs to the next figure.
  "confession": [
    "File:Paintings in the Church of the Theotokos Peribleptos of Ohrid 0143.jpg",
  ],
  "transfiguration": [
    "File:Transfiguration of Christ Icon Sinai 12th century.jpg",
    "File:042 Transfiguration of Jesus Icon from Saint Paraskevi Church in Langadas.jpg",
    "File:Icon of the Transfiguration from Saint Catherine's, Sinai.jpg",
    "File:Icon of transfiguration (Spaso-Preobrazhensky Monastery, Yaroslavl).jpg",
  ],
  "lostsheep": [
    "File:The Good Shepherd from the Imperial Palace of Constantinople 5th-6th century AD.jpg",
    "File:Ravenna — The Good Shepherd mosaic.jpg",
  ],
  // The blessing of the children. Paris, BnF grec 74, 11th c. (see the 2026-11-02 HANDOFF block). Luke's 18:15-17 shows it too.
  "children": [
    "File:Grec 74 fol 35v.jpg",
  ],
  // The rich young man. Paris, BnF grec 510 (Homilies of St Gregory, Constantinople, 879-883),
  // fol. 87v (Commons "f 188"): the left half of the middle band, lettered Ο ΠΛΟΥϹΙΟϹ Ο
  // ΕΠΕΡΩΤΩΝ ΤΟΝ Κ(ΥΡΙΟ)Ν. A whole page of several scenes; the reading says which figures are
  // this passage. Luke's 18:18-23 shows it too. Nothing in it is Matthew-only.
  "richman": [
    "File:Homilies of Gregory the Theologian gr. 510, f 188.jpg",
  ],
  "vineyard": "File:Workers in the vineyard, Minuscule 269 (11th century).jpg",
  "blind20": "File:Christ heals two Jericho blind men.jpg",
  "entry": [
    "File:Baiophoros Dionysiou.jpg",
    "File:005 Entry into Jerusalem Icon from Saint Paraskevi Church in Langadas.jpg",
    "File:18 Triumphal entry into Jerusalem Icon from Saint Paraskevi Church in Adam..jpg",
    "File:Entry into Jerusalem (Afon icon).jpg",
  ],
  "temple": [
    "File:Christ banish tradesmen from Temple (Monreale).jpg",
    "File:Rossano Gospels - Cleansing of the Temple.jpg",
  ],
  "figtree21": [
    "File:074 Cursing the fig tree Icon from Saint Paraskevi Church in Langadas.jpg",
    "File:Fig tree cursed 04-16.jpg",
  ],
  "wedding": "File:Parable of the Wedding Feast 04-14.jpg",
  "olivet": "File:Second Coming by G.Klontzas (16th c.).jpg",
  "virgins": [
    "File:RossGospWiseFoolVirginsF4.jpg",
    "File:Ten virgins 05-15.jpg",
  ],
  "judgment": [
    "File:Separation of Sheep and Goats MET cdi24-144-4s1.jpg",
    "File:John Tokhabi, Last Judgment, around 1100. Icon, tempera. St Catherine monastery on Sinai, Egypt.jpg",
  ],
  "anointing26": "File:Monreale - Anointing at Bethany.jpg",
  "judas26": "File:Judas receiving money, icon of Yaroslavl (19 c, priv.coll).jpg",
  "supper": [
    "File:Deipnos Mystikos Dionysiou.jpg",
    "File:05 Last Supper Icon from Saint Paraskevi Church in Adam.jpg",
    "File:Kirillo-Belozersky iconostasis 12 - Last Supper.jpg",
  ],
  "denial26": "File:Alektor Petrou Dionysiou.jpg",
  "gethsemane": [
    "File:The Lord's prayer in Gethsemane - Stavronikita monastery, Mt Athos - Theophanes of Crete, 16th c..jpg",
    "File:Gethsemane Dionysiou.jpg",
    "File:Cathedral (Monreale) - Right wing transept - Agony in the Garden.jpg",
  ],
  "arrest26": [
    "File:Prodosia Dionysiou.jpg",
    "File:Judas's kiss (Monreale).jpg",
    "File:Kiss of Judas (Church of Saint Nicolas the Orphan).jpg",
  ],
  "trial": [
    "File:Krinomenos Christou Dionysiou.jpg",
    "File:Christ before Caiaphas, GRACANICA 1 090A7764.jpg",
  ],
  "judas27": [
    "File:Ypestrepseta Triakonta Argyria Ioudas.jpg",
    "File:Judas hangs himself. Gelati fresco.JPG",
  ],
  "pilate": [
    "File:Aponepsis Pilatou Dionysiou.jpg",
    "File:Pilate judgement (icon).jpg",
    "File:Flagellation of Christ (icon).jpg",
  ],
  "crucifixion": [
    "File:Stavrosis Dionysiou.jpg",
    "File:Crucifixion Icon Sinai 12th century.jpg",
    "File:024 Crucifixion of Jesus Icon from Saint Paraskevi Church in Langadas.jpg",
    "File:Double-sided icon - Crucifixion and Hodegetria (9-13th c., Byzantine museum).jpg",
  ],
  "burial": [
    "File:Epitaphios Threnos Dionysiou.jpg",
    "File:Lamentation icon Nerezi MK.jpg",
    "File:Lamentation by Emmanuel Lambardos (Byzantine museum).jpg",
    "File:09 Epitaphios Icon in Assumption of Mary Church in Agios Vasileios.jpg",
  ],
  // "Mnemeion Christou Dionysiou" was here and has been removed. Its painted inscription
  // reads Ο ΔΕ ΠΕΤΡΟС ΚΑΙ Ι(ΩΑΝΝΗ)С ΕΔΡΑΜΟΝ ΕΠΙ ΤΟ ΜΝΗΜΕΙΟΝ — "but Peter and John ran to
  // the sepulchre" — and it paints the empty tomb with the grave-clothes and the folded
  // napkin, labelled Ο ΑΓΙΟС ΤΑΦΟС. That is John 20 and Luke 24 on the morning of the
  // Resurrection, not the sealing and the watch of 27:62-66, and Matthew nowhere reports
  // Peter running to the tomb, so there is no passage here it belongs to.
  "guard27": [
    "File:Sealing of Christ's Tomb (Russia, 19th c.).jpg",
    "File:Sleeping soldiers by Christ's tomb, Mileševa.jpg",
  ],
  "resurrection": "File:Ide Topos pou Ekato Dionysiou.jpg",
  "commission": "File:Christos Apostolois Dionysiou.jpg",

// ---- Paris gr. 74, whole folios from Gallica (2026-12-03; see HANDOFF) ----
  "boy17": [
    "GALLICA:Grec 74 fol 34v",
  ],
  "servant": [
    "GALLICA:Grec 74 fol 37r",
  ],

// ---- Paris gr. 74, whole folios from Gallica: the four medium matches (2026-12-04; see HANDOFF) ----
  "tax17": [
    "GALLICA:Grec 74 fol 35r",
  ],
  "caesar22": [
    "GALLICA:Grec 74 fol 44r",
  ],
};
