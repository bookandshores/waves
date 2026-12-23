// B&S Atlas of Books: pin data. Edit this file to add or change pins; atlas.js reads it.
// RULES: every pin is a book's STATED setting (from our own book page/blurb or the publisher/major press, see "src").
// If a book names no real place (theory, tech, essays, memoirs that span many cities, etc.), the pin is the publishing press.
// Those pins set published: true and are labeled "Published in [city] by [press]", never as a story setting.
// "area": true = the book names a region, not an exact address, so the pin sits inside the region (shown as a dashed ring).
// "page": our own page for the book. "bookstore.html" means the book only has a card in our bookstore (no dedicated page yet).
// "partner": optional, name of the press, author or organization that paid for a Launch Pin. Shows a "Partner pin" label on the card and the place page.
// "aliases": extra atlas.html# hashes that open this place (e.g. palm-house-blue-plaque -> london-thames).
// "bluePlaque": on a book, adds a London-blue-plaque line to that book's popup: "[Author]'s [Title] was read here."
// Buy link is https://bookshop.org/a/125864/<ISBN13> (affiliate ID 125864), unless "buy" gives the bookstore listing URL (e.g. a press).
window.bsAtlas = [
  { id: "dublin", name: "Dublin, Ireland", lng: -6.2603, lat: 53.3498, area: false, cc: "IE", cont: "Europe", reg: ["dublin", "leinster", "ireland"], books: [
    { title: "All Them Dogs", author: "Djamel White", isbn: "9798217046676", cover: "atlas/cover-all-them-dogs.jpg",
      setting: "West Dublin", note: "A gangland thriller. Longlisted for the 2026 Booker Prize.",
      page: "book-all-them-dogs.html",
      src: "book-all-them-dogs.html (\"West Dublin gangland\")" },
    { title: "Ambivalence: An Education", author: "Brian Dillon", isbn: "9798896231103", cover: "atlas/cover-ambivalence.jpg",
      setting: "Dublin, late 1980s and 1990s", note: "A memoir of growing up on books and ideas.",
      page: "book-ambivalence.html",
      src: "book-ambivalence.html (\"Dublin in the late 1980s and 1990s\")" }
  ]},
  { id: "zurich", name: "Zurich, Switzerland", lng: 8.5417, lat: 47.3769, area: false, cc: "CH", cont: "Europe", reg: ["zurich", "zürich", "switzerland"], books: [
    { title: "Switzy", author: "Emma Cline", isbn: "9780593595244", cover: "atlas/cover-switzy.jpg",
      setting: "Zurich (the last stop), after London and France", note: "A last pilgrimage across Europe. Longlisted for the 2026 Booker Prize.",
      page: "book-switzy.html",
      src: "book-switzy.html (flight to a clinic in Zurich; dinner in London; friend in France)" }
  ]},
  { id: "ucla-westwood", name: "UCLA, Westwood, Los Angeles", lng: -118.4452, lat: 34.0689, area: false, cc: "US", cont: "North America", reg: ["ucla", "westwood", "los angeles", "la", "california"], books: [
    { title: "Arrows of Desire", author: "Peter Wollen", isbn: "9781836741176", cover: "atlas/cover-arrows-of-desire.jpg",
      setting: "UCLA in the 1990s, where Wollen taught and spent his mornings in the Arts Library chasing one text to the next", note: "Selected Writings 1963\u20132002, edited by Kodwo Eshun, Oliver Fuke & Nicolas Helm-Grovas. Verso.",
      page: "book-arrows-of-desire.html",
      src: "Adrian Martin, \"The One That Remembers Also Sings,\" Los Angeles Review of Books, Nov 4, 2026 (Chon Noriega, Wollen's UCLA colleague in the 1990s: \"He would spend his mornings in the Arts Library\"), https://lareviewofbooks.org/article/arrows-of-desire-peter-wollen-film-criticism-director/" }
  ]},
  { id: "dordogne", name: "Dordogne, France", lng: 0.7500, lat: 45.1000, area: true, cc: "FR", cont: "Europe", reg: ["dordogne", "nouvelle-aquitaine", "perigord", "france"], books: [
    { title: "Practicing Dying", author: "Charlotte Northall", isbn: "9781068758645", cover: "Practice.png",
      setting: "A Zen Buddhist monastery in a forested national park in the Dordogne, rural France", note: "A literary anti-memoir of addiction and monastery life. Pilot Press.",
      page: "bookstore.html", buy: "https://www.pilotpress.co.uk/catalogue",
      src: "Publisher synopsis (\"a Zen Buddhist monastery in rural France\"), charlottenorthall.com/about-2; author's Chapter 5 excerpt (\"a forested national park in the Dordogne\"), https://charlottenorthall.substack.com/p/chapter-5" }
  ]},
  { id: "stockholm", name: "Stockholm, Sweden", lng: 18.0686, lat: 59.3293, area: true, cc: "SE", cont: "Europe", reg: ["stockholm"], books: [
    { title: "The Sandman", author: "Lars Kepler", isbn: "9780525433057", cover: "atlas/cover-the-sandman.jpg",
      setting: "Outside Stockholm", note: "Swedish crime thriller, translated by Neil Smith.",
      page: "book-the-sandman.html",
      src: "book-the-sandman.html (\"Late one night outside Stockholm\")" }
  ]},
  { id: "positano", name: "Mongibello, Italy (made up)", lng: 14.4850, lat: 40.6281, area: true, cc: "IT", cont: "Europe", reg: ["positano", "campania", "amalfi coast", "mongibello"], books: [
    { title: "The Talented Mr. Ripley", author: "Patricia Highsmith", isbn: "9780393332148", cover: "atlas/cover-talented-mr-ripley.jpg",
      setting: "Mongibello, a made-up Italian coastal town (modeled on Positano)", note: "The pin sits on Positano, the real town Highsmith borrowed.",
      page: "book-talented-mr-ripley.html",
      src: "book-talented-mr-ripley.html (\"the Italian coast\"); Mongibello fictional, based on Positano: NYT T Magazine 2021-03-24, Condé Nast Traveler" }
  ]},
  { id: "como", name: "Lake Como, Italy", lng: 9.2570, lat: 45.9936, area: true, cc: "IT", cont: "Europe", reg: ["como", "lake como", "lombardy", "lombardia"], books: [
    { title: "The Plunge", author: "Lila Raicek", isbn: "9780778310600", cover: "atlas/cover-the-plunge.jpg",
      setting: "Manhattan to Lake Como, one summer", note: "A summer thriller of desire and betrayal.",
      page: "bookstore.html",
      src: "bookstore.html card blurb (\"Manhattan to Lake Como\"); Kirkus, Library Journal" }
  ]},
  { id: "london-east", name: "East London, England", lng: -0.0300, lat: 51.5150, area: true, cc: "GB", cont: "Europe", reg: ["london", "east london", "greater london", "england"], books: [
    { title: "Nova Scotia House", author: "Charlie Porter", isbn: "9781643622002", cover: "atlas/cover-nova-scotia-house.jpg",
      setting: "A London council block that never gets a real address", note: "Porter calls it \"a parallel universe\" very close to London. Tower Hamlets was his starting point.",
      page: "book-nova-scotia-house.html",
      src: "book-nova-scotia-house.html; bookstore.html card blurb (\"a London flat\"); Nightboat Books interview with Porter; World of Interiors (Dorset Estate, Tower Hamlets)" }
  ]},
  { id: "kent", name: "Kent coast, England", lng: 1.2000, lat: 51.1000, area: true, cc: "GB", cont: "Europe", reg: ["kent", "england"], books: [
    { title: "The End of Everything", author: "M. John Harrison", isbn: "9798217438655", cover: "atlas/cover-the-end-of-everything.jpg",
      setting: "The coast of Kent, where a beachcomber works the Channel", note: "Shortlisted for the 2026 Booker Prize.",
      page: "book-the-end-of-everything.html",
      src: "booker-2026-shortlist.html (\"the coast of Kent\"); book-the-end-of-everything.html (\"the Channel\")" }
  ]},
  { id: "hebrides", name: "Outer Hebrides, Scotland", lng: -6.9000, lat: 57.9000, area: true, cc: "GB", cont: "Europe", reg: ["outer hebrides", "hebrides", "western isles", "scotland"], books: [
    { title: "John of John", author: "Douglas Stuart", isbn: "9780802167194", cover: "atlas/cover-john-of-john.jpg",
      setting: "A Calvinist island community in the Outer Hebrides", note: "Shortlisted for the 2026 Booker Prize.",
      page: "booker-2026-shortlist.html#9780802167194",
      src: "booker-2026-shortlist.html (\"a Calvinist island community in the Outer Hebrides\")" }
  ]},
  { id: "manhattan", name: "Manhattan, New York", lng: -73.9855, lat: 40.7580, area: false, cc: "US", cont: "North America", reg: ["manhattan", "new york", "new york city", "nyc", "new york county"], books: [
    { title: "Carol", author: "Patricia Highsmith", isbn: "9780393325997", cover: "atlas/cover-carol.jpg",
      setting: "Midtown Manhattan, at a department store toy counter, 1950s", note: "First published in 1952 as The Price of Salt.",
      page: "book-carol.html",
      src: "book-carol.html (department store clerk); Frankenberg's, Manhattan: Astra Magazine, Wikipedia (Carol film)" },
    { title: "Going Down in Gotham", author: "Zoe Hansen", isbn: "9798994335628", cover: "atlas/cover-going-down-in-gotham.jpg",
      setting: "Manhattan, 1980s, by way of London", note: "A memoir of MTV, heroin, and a madam's-eye view of the city.",
      page: "bookstore.html",
      src: "bookstore.html card blurb (\"London to 1980s New York ... Manhattan\")" },
    { title: "Office Politics", author: "Wilfrid Sheed", year: 1966, isbn: "9781961341180", cover: "atlas/cover-office-politics.jpg",
      setting: "A drab office on the east side of Manhattan: the staff of The Outsider, a small highbrow weekly, 1960s", note: "A McNally Editions reissue of the 1966 novel.",
      page: "bookstore.html",
      src: "author-of-the-month.html (Lethem's Office Politics pick); Electric Literature, \"Wilfrid Sheed's Office Politics Reconsidered\" (the office is \"somewhere on the east side of Manhattan\"); McNally Editions (publisher page: a satire of 1960s intellectual New York, set at the magazine The Outsider)" },
    { title: "Audition", author: "Katie Kitamura", year: 2025, isbn: "9780593852323", cover: "Audition.png",
      setting: "A Manhattan restaurant, where two people meet for lunch, and rehearsals for a premiere", note: "A novel by Katie Kitamura. Riverhead / Penguin Random House. Finalist for the Booker Prize and the Pulitzer Prize.",
      page: "bookstore.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/762930/audition-by-katie-kitamura/",
      src: "Riverhead / Penguin Random House book page (\"Two people meet for lunch in a Manhattan restaurant. She's an accomplished actress in rehearsals for an upcoming premiere\")" }
  ]},
  { id: "brooklyn", name: "Brooklyn, New York", lng: -73.9442, lat: 40.6782, area: false, cc: "US", cont: "North America", reg: ["brooklyn", "kings county", "new york", "new york city", "nyc"], books: [
    { title: "Pure Ox", author: "Mateo Askaripour", isbn: "9798217178995", cover: "atlas/cover-pure-ox.jpg",
      setting: "Brooklyn", note: "A sanitation worker, a secret manuscript, a book deal, and a strike.",
      page: "bookstore.html",
      src: "bookstore.html card blurb (\"A Brooklyn sanitation worker\")" },
    { title: "US v. THEM", author: "Ronen Givony", year: 2026, isbn: "9781419775260", cover: "atlas/cover-us-v-them.jpg",
      setting: "Brooklyn, mainly the Williamsburg and Greenpoint waterfront scene, 2004\u20132014", note: "Nonfiction: an oral-style history of the indie-music decade in New York. Pinned because the book is about one place, Brooklyn.",
      page: "bookstore.html",
      src: "Abrams (publisher page: Us v. Them, the Brooklyn indie-music scene 2004\u20132014); Brooklyn Magazine interview (Mar. 24, 2026); Library Journal review" },
    { title: "Motherless Brooklyn", author: "Jonathan Lethem", year: 1999, isbn: "9780375724831", cover: "atlas/cover-motherless-brooklyn.jpg",
      setting: "Brooklyn: a Tourettic private eye and the orphans of Frank Minna's agency", note: "Won the 1999 National Book Critics Circle Award for fiction.",
      page: "bookstore.html",
      src: "author-of-the-month.html (\"a Brooklyn orphan with Tourette's\"); Wikipedia (Motherless Brooklyn): Lionel Essrog and the Minna Men are orphans from Brooklyn; NBCC Award 1999" }
  ]},
  { id: "massachusetts", name: "Coastal Massachusetts, USA", lng: -70.7000, lat: 42.5000, area: true, cc: "US", cont: "North America", reg: ["massachusetts", "cape ann", "new england"], books: [
    { title: "The Things We Never Say", author: "Elizabeth Strout", isbn: "9798217154746", cover: "atlas/cover-the-things-we-never-say.jpg",
      setting: "Coastal Massachusetts", note: "Shortlisted for the 2026 Booker Prize. Our blurb names the coast, not the town.",
      page: "booker-2026-shortlist.html#9798217154746",
      src: "booker-2026-shortlist.html (\"coastal Massachusetts\")" }
  ]},
  { id: "oklahoma", name: "Rural Oklahoma, USA", lng: -97.5000, lat: 35.5000, area: true, cc: "US", cont: "North America", reg: ["oklahoma"], books: [
    { title: "The Housewives Underground", author: "Kaitlyn Tiffany", isbn: "9780593728628", cover: "atlas/cover-the-housewives-underground.jpg",
      setting: "Rural Oklahoma, where the book opens: the day the president was shot", note: "Nonfiction. The opening scene is two sisters at their TV trays.",
      page: "bookstore.html",
      src: "bookstore.html card excerpt (\"two sisters in rural Oklahoma\")" }
  ]},
  { id: "owens", name: "Owens Valley, California", lng: -118.2000, lat: 36.8000, area: true, cc: "US", cont: "North America", reg: ["owens valley", "inyo county", "california"], books: [
    { title: "Aqua", author: "Chiara Barzini", isbn: "9781961884908", cover: "atlas/cover-aqua.jpg",
      setting: "The Los Angeles Aqueduct, from Owens Valley to the Salton Sea", note: "Water, Hollywood, and California's lost dreams. The pin marks where the aqueduct begins.",
      page: "bookstore.html",
      src: "bookstore.html card blurb; Unnamed Press (publisher page)" }
  ]},
  { id: "lee", name: "Lee County, Virginia", lng: -83.1043, lat: 36.6826, area: true, cc: "US", cont: "North America", reg: ["lee county", "virginia", "appalachia"], books: [
    { title: "Demon Copperhead", author: "Barbara Kingsolver", isbn: "9780063251984", cover: "atlas/cover-demon-copperhead.jpg",
      setting: "Lee County, in the Appalachian mountains of southwest Virginia", note: "The pin sits on Jonesville, the county seat.",
      page: "bookstore.html",
      src: "Wikipedia (Demon Copperhead); Boston Globe; barbarakingsolver.com (southern Appalachia)" }
  ]},
  { id: "kingston", name: "Kingston, Jamaica", lng: -76.7936, lat: 17.9712, area: false, cc: "JM", cont: "North America", reg: ["kingston", "jamaica", "caribbean"], books: [
    { title: "The Disappearers", author: "Marlon James", isbn: "9780593717202", cover: "atlas/cover-the-disappearers.jpg",
      setting: "Kingston, Jamaica, the 1980s", note: "Shortlisted for the 2026 Booker Prize.",
      page: "booker-2026-shortlist.html#9780593717202",
      src: "booker-2026-shortlist.html (\"Kingston, Jamaica, the 1980s\")" }
  ]},
  { id: "tokyo", name: "Tokyo, Japan", lng: 139.6890, lat: 35.6830, area: true, cc: "JP", cont: "Asia", reg: ["tokyo", "kanto", "yoyogi"], books: [
    { title: "A Quiet Place", author: "Seichō Matsumoto", isbn: "9780593979082", cover: "atlas/cover-a-quiet-place.jpg",
      setting: "Tokyo, in a hillside neighborhood called Yoyogi (it opens on a business trip in the Kansai region)", note: "A postwar mystery about a wife's secret life.",
      page: "bookstore.html",
      src: "Bitter Lemon Press, Penguin Random House, East Asian Literature in Translation (Yoyogi, Tokyo)" }
,
    { title: "After Dark", author: "Haruki Murakami, tr. Jay Rubin", year: 2008, isbn: "9780307278739", cover: "9780307278739.jpg", page: "book-after-dark.html",
      setting: "Tokyo, one night from midnight to dawn, through \"the sleeping city\"", note: "Weekly Reads, Dec 13. Vintage, paperback. The publisher names only Tokyo, so the dashed ring marks the city.",
      srcUrl: "https://www.penguinrandomhouse.com/books/118712/",
      src: "Penguin Random House book page (\"a thrilling account of the magical hours separating midnight from dawn\"; \"an odyssey through the sleeping city\"; \"a diverse cast of Tokyo residents\")" }
  ]},
  { id: "hiroshima", name: "Hiroshima, Japan", lng: 132.4553, lat: 34.3853, area: false, cc: "JP", cont: "Asia", reg: ["hiroshima"], books: [
    { title: "Hiroshima, 8:15: The Lost Memoir", author: "Kiyoshi Tanimoto", isbn: "9798217197972", cover: "atlas/cover-hiroshima-8-15.jpg",
      setting: "Hiroshima, the morning of August 6, 1945", note: "Nonfiction. A survivor's memoir of one morning.",
      page: "bookstore.html",
      src: "bookstore.html card excerpt (\"The world's first atomic bomb had exploded in the sky above Hiroshima\")" }
  ]}
  ,
  /* ---- Gothic October route (see window.bsRoutes below) ----
     Classics have no page on our site yet, so they carry "srcUrl" (a setting source) instead of "page".
     Covers for the public-domain classics are real first-edition covers or title pages from Wikimedia Commons (public domain);
     filenames are listed in atlas/CREDITS.txt. Buy links point at a current Penguin Classics / OWC paperback ISBN. */
  { id: "otranto", name: "Otranto, Italy (the castle is made up)", lng: 18.4897, lat: 40.1469, area: true, cc: "IT", cont: "Europe", reg: ["otranto", "apulia", "puglia", "lecce"], books: [
    { title: "The Castle of Otranto", author: "Horace Walpole", year: 1764, isbn: "9780140437676", cover: "atlas/cover-otranto.jpg",
      setting: "A haunted castle at \"Otranto\" in the Kingdom of Naples", note: "Usually called the first Gothic novel. The castle is invented, Walpole took the name from a map of Naples.",
      srcUrl: "https://kids.britannica.com/scholars/article/The-Castle-of-Otranto/484203",
      src: "Britannica (Castle of Otranto): fictional castle named from a map of Naples; 1764. Cover: 1764 title page, Wikimedia Commons, public domain." }
  ]},
  { id: "geneva", name: "Geneva, Switzerland", lng: 6.1432, lat: 46.2044, area: false, cc: "CH", cont: "Europe", reg: ["geneva", "geneve", "genève", "switzerland"], books: [
    { title: "Frankenstein", author: "Mary Shelley", year: 1818, isbn: "9780141439471", cover: "atlas/cover-frankenstein.jpg",
      setting: "Geneva, Victor's family home, then Ingolstadt, the Alps and the Arctic", note: "Shelley began it near Geneva in the summer of 1816.",
      srcUrl: "https://www.britannica.com/topic/Frankenstein-novel",
      src: "Britannica (Frankenstein): Victor raised in Geneva; written at Lake Geneva 1816. Cover: 1818 title page, Wikimedia Commons, public domain." }
  ]},
  { id: "thornfield", name: "Derbyshire, England (Thornfield is made up)", lng: -1.6527, lat: 53.3277, area: true, cc: "GB", cont: "Europe", reg: ["derbyshire", "hathersage", "peak district", "england"], books: [
    { title: "Jane Eyre", author: "Charlotte Brontë", year: 1847, isbn: "9780141441146", cover: "atlas/cover-jane-eyre.jpg",
      setting: "Thornfield Hall, an invented house in the English Midlands", note: "The pin sits at Hathersage, near North Lees Hall, the model most often suggested. Other houses are suggested too.",
      srcUrl: "https://en.wikipedia.org/wiki/Thornfield_Hall",
      src: "Wikipedia (Thornfield Hall); Peak District National Park (North Lees Hall); Derbyshire HER. Fictional house, model is tradition not proof. Cover: 1847 title page, Wikimedia Commons, public domain." }
  ]},
  { id: "yorkshire", name: "Yorkshire moors, England", lng: -1.9600, lat: 53.8300, area: true, cc: "GB", cont: "Europe", reg: ["yorkshire", "west yorkshire", "north yorkshire", "haworth", "england"], books: [
    { title: "Wuthering Heights", author: "Emily Brontë", year: 1847, isbn: "9780141439556", cover: "atlas/cover-wuthering-heights.jpg",
      setting: "The Yorkshire moors, at Wuthering Heights and Thrushcross Grange", note: "Both houses are invented. The pin sits on the moors near Haworth, where the Brontës lived.",
      srcUrl: "https://en.wikipedia.org/wiki/Wuthering_Heights",
      src: "Wikipedia (Wuthering Heights): set on the Yorkshire moors; houses fictional. Cover: 1847 first edition, Houghton Library via Wikimedia Commons, public domain." },
    { title: "Victorian Psycho", author: "Virginia Feito", year: 2025, isbn: "9781324097785", cover: "atlas/cover-victorian-psycho.jpg",
      setting: "Ensor House, a manor on the moorland of Grim Wolds, Yorkshire, in the 19th century", note: "Grim Wolds and Ensor House are made up. No real town is named, so the pin shares the Yorkshire moors ring. The film opens in theaters Nov 13, 2026.",
      page: "book-victorian-psycho.html",
      srcUrl: "https://www.bookpage.com/reviews/victorian-psycho-virginia-feito-book-review/",
      src: "W. W. Norton UK book page (\"Grim Wolds, England: Winifred Notty arrives at Ensor House\"); BookPage review (\"old manor house in Yorkshire\"); BookRags study guide (\"the fictional Yorkshire village of Grim Wolds\"); New York Times Book Review 2025-02-01 (Ensor House \"on a stretch of moorland\"). Grim Wolds is fictional, so this is an area pin." }
  ]},
  { id: "london-gothic", name: "London, England", lng: -0.1365, lat: 51.5136, area: true, cc: "GB", cont: "Europe", reg: ["london", "greater london", "england"], books: [
    { title: "The Strange Case of Dr Jekyll and Mr Hyde", author: "Robert Louis Stevenson", year: 1886, isbn: "9780141439730", cover: "atlas/cover-jekyll-hyde.jpg",
      setting: "Fog-bound Victorian London", note: "Penguin's edition also has Olalla and The Body Snatcher.",
      srcUrl: "https://www.penguin.co.uk/books/54791/the-strange-case-of-dr-jekyll-and-mr-hyde-and-other-tales-of-terror-by-robert-louis-stevenson-ed--robert-mighall/9780141439730",
      src: "Penguin Classics page: \"the hunt through fog-bound London\". Cover: 1886 title page, UCLA copy via Wikimedia Commons, public domain." },
    { title: "The Picture of Dorian Gray", author: "Oscar Wilde", year: 1890, isbn: "9780141439570", cover: "atlas/cover-dorian-gray.jpg",
      setting: "Victorian London, from Mayfair drawing rooms to the docks", note: "Serialized in 1890, published as a book in 1891.",
      srcUrl: "https://en.wikipedia.org/wiki/The_Picture_of_Dorian_Gray",
      src: "Wikipedia (The Picture of Dorian Gray): set in London. Cover: 1891 book cover, Houghton Library via Wikimedia Commons, public domain." }
  ]},
  { id: "whitby", name: "Whitby, England", lng: -0.6206, lat: 54.4858, area: false, cc: "GB", cont: "Europe", reg: ["whitby", "north yorkshire", "yorkshire", "england"], books: [
    { title: "Dracula", author: "Bram Stoker", year: 1897, isbn: "9780141439846", cover: "atlas/cover-dracula.jpg",
      setting: "Whitby, where the Demeter runs aground (the book also opens in Transylvania)", note: "Stoker stayed in Whitby in the summer of 1890. Chapters VI to VIII are set there.",
      srcUrl: "https://whitbymuseum.org.uk/bram-stokers-signature-in-the-museum-visitor-book/",
      src: "Whitby Museum (Stoker's 1890 visit; chapters VI-VIII set in Whitby). Cover: 1897 first edition, Wikimedia Commons, public domain." }
  ]},
  { id: "kerry", name: "County Kerry, Ireland (Ballycrea is made up)", lng: -9.5500, lat: 52.1500, area: true, cc: "IE", cont: "Europe", reg: ["kerry", "county kerry", "munster", "ireland"], books: [
    { title: "Heap Earth Upon It", author: "Chloe Michelle Howarth", year: 2026, isbn: "9781685892531", cover: "atlas/cover-heap-earth-upon-it.jpg",
      setting: "Ballycrea, an invented village in County Kerry, January 1965", note: "A rural Gothic about siblings, secrets and a village that watches.",
      page: "bookstore.html",
      src: "Irish Times review (set in 1965 in Ballycrea, Co Kerry); GCN interview (\"rural Gothic\"); Penguin Random House page (\"Gothic, lush, and suspenseful\"). Cover: our own HEAP.png." }
  ]}
  ,
  /* ---- Added with the place search (v1.2). Same rules: stated settings only, sources cited in "src". ---- */
  { id: "orkney", name: "Orkney, Scotland", lng: -3.2976, lat: 58.9646, area: true, cc: "GB", cont: "Europe", reg: ["orkney","orkney islands","stromness","scotland"], books: [
    { title: "Air", author: "Christian Kracht (trans. Daniel Bowles)", year: 2026, isbn: "9781324094586", cover: "atlas/cover-air.jpg",
      setting: "A remote island in the Orkney archipelago (the narrator's home in Stromness); a data center near Stavanger, Norway, also figures", note: "A novel of data, isolation and the end of silence.",
      page: "bookstore.html",
      src: "Guardian review; W. W. Norton; WSJ review (Orkney home in Stromness). Pin sits on Orkney; the Norway data center is not pinned." }
  ]},
  { id: "sonora", name: "Sonora, Mexico", lng: -111.0, lat: 29.8, area: true, cc: "MX", cont: "North America", reg: ["sonora","sonoran desert","mexico","seri"], books: [
    { title: "The Ego Trip: Psychedelic Toads, a Trail of Deaths, and the Guru Who Peddled Transcendence", author: "Kimon de Greef", year: 2026, isbn: "9780385550246", cover: "atlas/cover-the-ego-trip.jpg",
      setting: "The Sonoran Desert of northern Mexico, where the guru's toad-venom ceremonies were held", note: "Nonfiction. Follows the psychedelic-toad trail and its dead.",
      page: "bookstore.html",
      src: "Penguin Random House page; The Border Chronicle; Guardian review (Sonora, Mexico)" }
  ]},
  { id: "monterey", name: "Monterey Bay, California", lng: -121.9017, lat: 36.6177, area: true, cc: "US", cont: "North America", reg: ["monterey","monterey bay","monterey county","california","cannery row","central coast"], books: [
    { title: "Tin Can Coast", author: "Joseph Ogilvy", isbn: "9781639736812", cover: "atlas/cover-tin-can-coast.jpg",
      setting: "The California coast around Monterey and its sardine canneries", note: "A history of the coast that fed, and then ate, its own fishery.",
      page: "bookstore.html",
      src: "Bloomsbury page; WSJ review (Monterey / Cannery Row, California coast)" }
  ]},
  { id: "congo", name: "Congo River, DR Congo", lng: 25.19, lat: 0.52, area: true, cc: "CD", cont: "Africa", reg: ["congo","congo river","democratic republic of the congo","dr congo","kisangani","stanley falls","africa"], books: [
    { title: "Heart of Darkness and the Congo Diary", author: "Joseph Conrad", year: 1899, isbn: "9780141441672", cover: "atlas/cover-heart-of-darkness.jpg",
      setting: "A steamer up the Congo River in the Congo Free State (the book never names the river; Conrad made the trip in 1890). The pin sits at Kisangani, near the Inner Station.", note: "A public-domain classic. Cover: the 1899 Blackwood's Magazine issue where it first ran.",
      srcUrl: "https://kids.britannica.com/scholars/article/Heart-of-Darkness/485080",
      src: "Britannica (Congo River, Belgian company); Read the Places (Matadi to Stanley Falls / Kisangani route); EBSCO Research Starters (Conrad's 1890 Congo trip). Penguin Classics ISBN checked on Open Library." }
  ]},
  { id: "tobago", name: "Orinoco delta, off Venezuela (Crusoe's island is made up)", lng: -60.7, lat: 11.2, area: true, cc: "TT", cont: "South America", reg: ["tobago","trinidad","trinidad and tobago","orinoco","venezuela","caribbean","brazil","bahia"], books: [
    { title: "Robinson Crusoe", author: "Daniel Defoe", year: 1719, isbn: "9780141439822", cover: "atlas/cover-robinson-crusoe.jpg",
      setting: "An uninhabited island \"on the coast of America, near the mouth of the great river Oroonoque\", with Trinidad to its west. Tobago is the usual real-world match. Crusoe's plantation years are in Brazil.", note: "A public-domain classic. Cover: the 1719 first-edition frontispiece and title page.",
      srcUrl: "https://kids.britannica.com/scholars/article/Robinson-Crusoe/486430",
      src: "Defoe's own title page and text (Orinoco, Trinidad to the W/NW); Britannica; Wikipedia, Tobago (\"roughly matches the island in Robinson Crusoe\")" }
  ]},
  /* ---- Added with the bookstore-catalog batch (branch bs/atlas-prize-pins). Same rules: stated settings only, sources cited in "src". ---- */
  { id: "iowa-city", name: "Iowa City, Iowa", lng: -91.5302, lat: 41.6611, area: false, cc: "US", cont: "North America", reg: ["iowa city", "iowa", "johnson county", "midwest"], books: [
    { title: "Small Rain", author: "Garth Greenwell", year: 2024, isbn: "9781250397508", cover: "atlas/cover-small-rain.jpg",
      setting: "Iowa City, in a hospital ER and ICU, six months into the Covid pandemic", note: "A poet's two weeks in intensive care, told with tenderness and a partner waiting at home.",
      page: "bookstore.html",
      src: "The Atlantic review (a hospital in Iowa City); WSJ review (a poet in Iowa City, six months into the pandemic); Guardian review (first Greenwell novel set in the US, a hospital in Iowa)" }
  ]},
  { id: "hollywood", name: "Hollywood, Los Angeles", lng: -118.3267, lat: 34.1016, area: true, cc: "US", cont: "North America", reg: ["hollywood", "los angeles", "la", "california", "los angeles county"], books: [
    { title: "Black Dahlia", author: "William J. Mann", year: 2026, isbn: "9781668075906", cover: "atlas/cover-black-dahlia.jpg",
      setting: "Los Angeles, 1946 to 1947: the Hollywood streets where Elizabeth Short struggled, and the vacant lot where she was found", note: "True crime that gives the victim her dignity back and takes apart the old lesbian-murder myth.",
      page: "bookstore.html",
      src: "Simon & Schuster (publisher page: the 1947 murder, midcentury Hollywood); Kirkus review (January 15, 1947, Los Angeles; the seedier streets of Hollywood in the '40s); Cinesaurus Rex interview with Mann (the \"lesbian theory\" as homophobic myth)" }
  ]},
  { id: "harlem", name: "Harlem, New York", lng: -73.9465, lat: 40.8116, area: true, cc: "US", cont: "North America", reg: ["harlem", "sugar hill", "new york", "new york city", "nyc", "manhattan"], books: [
    { title: "Cool Machine", author: "Colson Whitehead", year: 2026, isbn: "9780385550505", cover: "atlas/cover-cool-machine.jpg",
      setting: "Harlem, 1981 to 1986, roving across the whole city from Windows on the World to Sugar Hill", note: "Last of the Harlem Trilogy. A Kirkus Prize finalist.",
      page: "bookstore.html",
      src: "Penguin Random House page (1980s New York, \"up in Harlem\"); Wikipedia (Cool Machine: set in Harlem, NYC); Penn Libraries catalog (Harlem (New York, N.Y.)--Fiction); Kirkus (Kirkus Prize finalist)" }
  ]},
  { id: "upper-east-side", name: "Upper East Side, Manhattan", lng: -73.9566, lat: 40.7736, area: true, cc: "US", cont: "North America", reg: ["upper east side", "manhattan", "new york", "new york city", "nyc"], books: [
    { title: "Chronic City", author: "Jonathan Lethem", year: 2009, isbn: "9780307277527", cover: "atlas/cover-chronic-city.jpg",
      setting: "The Upper East Side of Manhattan, in a foggy, surreal city with a tiger on the loose", note: "A former child star and a paranoid pop-culture critic wander a strange New York.",
      page: "bookstore.html",
      src: "author-of-the-month.html (\"a foggy, surreal Manhattan with a tiger on the loose\"); Wikipedia (Chronic City): Lethem said it is \"set on the Upper East Side of Manhattan\"" }
  ]},
  { id: "boerum-hill", name: "Boerum Hill, Brooklyn", lng: -73.9857, lat: 40.686, area: true, cc: "US", cont: "North America", reg: ["boerum hill", "dean street", "gowanus", "brooklyn", "kings county", "new york", "new york city", "nyc"], books: [
    { title: "The Fortress of Solitude", author: "Jonathan Lethem", year: 2003, isbn: "9780375724886", cover: "atlas/cover-fortress-of-solitude.jpg",
      setting: "Boerum Hill, Brooklyn, in the 1970s: two boys on the same block", note: "Funk, graffiti, superheroes and a friendship that breaks your heart a little.",
      page: "bookstore.html",
      src: "author-of-the-month.html (\"the same 1970s Brooklyn block\"); Wikipedia (The Fortress of Solitude; Jonathan Lethem): the two friends grow up on the same block in Boerum Hill" },
    { title: "Brooklyn Crime Novel", author: "Jonathan Lethem", year: 2023, isbn: "9780062938817", cover: "atlas/cover-brooklyn-crime-novel.jpg",
      setting: "Dean Street, Brooklyn, over more than fifty years", note: "One block, fifty years, and the kids who grew up on it. The pin sits in Boerum Hill, where Dean Street runs.",
      page: "bookstore.html",
      src: "author-of-the-month.html (\"more than fifty years of one Brooklyn neighborhood\"); HarperCollins page (blurb: \"If Dean Street could talk, Brooklyn Crime Novel would be its voice ... a half-century of Brooklyn's dirt\")" }
  ]},
  { id: "boerum-hill-lethem-essay", name: "Lethem's room, Boerum Hill, Brooklyn", lng: -73.9846, lat: 40.6853, area: false, cc: "US", cont: "North America", reg: ["boerum hill", "brooklyn", "new york", "new york city", "nyc", "lethem"], books: [
    { title: "9 Failures of the Imagination", author: "Jonathan Lethem", year: 2001, cover: "atlas/cover-lethem-9-failures.jpg",
      setting: "Lethem's own room in Boerum Hill, Brooklyn, in the days after September 11, 2001", note: "A New York Times Magazine essay, Sept. 23, 2001, written from home in Boerum Hill.",
      page: "bookstore.html",
      srcUrl: "https://www.nytimes.com/2001/09/23/magazine/9-failures-of-the-imagination.html",
      src: "The New York Times Magazine, \"9 Failures of the Imagination\" by Jonathan Lethem, Sept. 23, 2001 (opens: \"It began for me here, in the same room where I sit now, in Boerum Hill\")" }
  ]},
  { id: "bay-area-lethem-tension", name: "San Francisco Bay Area, California", lng: -122.33, lat: 37.82, area: true, cc: "US", cont: "North America", reg: ["bay area", "san francisco bay area", "oakland", "berkeley", "san francisco", "california", "lethem"], books: [
    { title: "A Different Kind of Tension", author: "Jonathan Lethem", year: 2025, isbn: "9780063388864", cover: "atlas/cover-different-kind-of-tension.jpg",
      setting: "The Bay Area, in the new story \"The Red Sun School of Thoughts\"", note: "New and selected stories from more than three decades, led by a never-before-published story set in the Bay Area. Paperback from Ecco, Sept. 1, 2026.",
      page: "bookstore.html",
      srcUrl: "https://penguinbookshop.com/book/9780063388864",
      src: "Alta, quoted on the Penguin Bookshop page (\"a brand-new Bay Area\u2013set story, 'The Red Sun School of Thoughts'\"); HarperCollins page (paperback on sale Sept. 1, 2026), https://www.harpercollins.com/products/a-different-kind-of-tension-jonathan-lethem" }
  ]},
  { id: "oakland", name: "Oakland, California", lng: -122.2712, lat: 37.8044, area: true, cc: "US", cont: "North America", reg: ["oakland", "san francisco", "bay area", "alameda county", "california"], books: [
    { title: "Gun, with Occasional Music", author: "Jonathan Lethem", year: 1994, isbn: "9780156028974", cover: "atlas/cover-gun-occasional-music.jpg",
      setting: "A near-future version of Oakland and San Francisco", note: "Noir, but weirder: a private eye, a rabbit in his waiting room and a kangaroo on his tail.",
      page: "bookstore.html",
      src: "author-of-the-month.html (\"a private eye in near-future Oakland\"); Wikipedia (Gun, with Occasional Music): a futuristic San Francisco and Oakland" }
  ]},
  { id: "ithaca", name: "Ithaca, New York", lng: -76.4966, lat: 42.444, area: false, cc: "US", cont: "North America", reg: ["ithaca", "tompkins county", "finger lakes", "new york", "upstate new york"], books: [
    { title: "Moosewood Cookbook", author: "Mollie Katzen", year: 1977, isbn: "9781607747390", cover: "atlas/cover-moosewood.jpg",
      setting: "Moosewood Restaurant, Ithaca, where the recipes were cooked", note: "A cookbook, not a novel. Hand-lettered recipes from a collective kitchen in Ithaca.",
      page: "bookstore.html",
      src: "Wikipedia (Mollie Katzen; Moosewood Restaurant): Katzen helped build Moosewood Restaurant in Ithaca in 1972-73 and The Moosewood Cookbook grew out of it; the restaurant is in Ithaca, New York" }
  ]},
  { id: "somerset", name: "Somerset, England", lng: -2.8, lat: 51.1, area: true, cc: "GB", cont: "Europe", reg: ["somerset", "west country", "england", "bristol"], books: [
    { title: "The Land in Winter", author: "Andrew Miller", year: 2024, isbn: "9798889661566", cover: "atlas/cover-land-in-winter.jpg",
      setting: "Somerset, in the West Country, December 1962 to February 1963 (the Big Freeze)", note: "Two neighboring couples, one dairy farm and a winter that will not end. Shortlisted for the 2025 Booker Prize.",
      page: "bookstore.html",
      src: "The Booker Prizes (book page: December 1962, the West Country; shortlisted for the Booker Prize 2025); Booker reading guide (Bill and Rita Simmons moved to Somerset from London); Hachette UK (Somerset, Bristol)" }
  ]},
  { id: "london-thames", name: "London, along the Thames", lng: -0.1, lat: 51.505, area: true, cc: "GB", cont: "Europe", reg: ["london", "greater london", "thames", "england"], aliases: ["palm-house-blue-plaque"], books: [
    { title: "The Palm House", author: "Gwendoline Riley", year: 2026, isbn: "9798896230526", cover: "atlas/cover-palm-house.jpg",
      setting: "London: a pub by the Thames and the literary magazine offices around it", note: "Longlisted for the 2026 Booker Prize. Friends, grief and a hostile takeover of a magazine.",
      bluePlaque: true,
      page: "bookstore.html",
      src: "The Booker Prizes (book page: long evenings in an ancient pub by the Thames; judges: \"rarefied London intellectual spaces\"; longlisted for the Booker Prize 2026)" },
    { title: "1984", author: "George Orwell", year: 1949, isbn: "9780451524935", cover: "atlas/cover-1984.jpg",
      setting: "London, chief city of Airstrip One, where Winston Smith works at the Ministry of Truth", note: "Britain renamed Airstrip One, in the superstate of Oceania.",
      page: "bookstore.html",
      src: "Wikipedia (Nineteen Eighty-Four): Winston Smith works at the Ministry of Truth in London; Great Britain is now Airstrip One, a province of Oceania" }
  ]},
  { id: "north-atlantic", name: "The North Atlantic (the transatlantic cable)", lng: -32, lat: 50.2, area: true, cc: "", cont: "Atlantic Ocean", reg: ["north atlantic", "north atlantic ocean", "atlantic", "atlantic ocean", "transatlantic", "at sea"], books: [
    { title: "The Great Eastern", author: "Howard A. Rodman", year: 2019, isbn: "9781644285541", cover: "atlas/cover-the-great-eastern.jpg",
      setting: "The North Atlantic, with scenes in New York, London, Paris and India (1850s-1870s). The pin sits on the open ocean along the transatlantic cable route", note: "Captain Nemo versus Captain Ahab, with the engineer Brunel caught between. An anticolonial sea adventure.",
      page: "book-the-great-eastern.html",
      srcUrl: "https://howardrodman.com/the-great-eastern/",
      src: "Howard Rodman's own book page (\"set in the 1850s-1870s in New York, London, Paris, India, and the North Atlantic\"); Melville House / Penguin Random House blurb (Nemo's fight against the laying of the Transatlantic cable); Walter Mosley blurb (the ship's mission to lay the Transatlantic cable). The novel moves between several places, so the pin marks only the North Atlantic; the other places are not pinned." }
  ]},
  { id: "atlantic-city", name: "Atlantic City, New Jersey, USA", lng: -74.4229, lat: 39.3643, area: false, cc: "US", cont: "North America", reg: ["atlantic city", "new jersey", "nj", "boardwalk", "jersey shore"], books: [
    { title: "Liberation Summer", author: "Micki McElya", year: 2026, isbn: "9781982166762", cover: "atlas/cover-liberation-summer.jpg",
      setting: "The Atlantic City Boardwalk, September 1968: the Miss America pageant protests", note: "Nonfiction. Pinned because the book builds to one place and one weekend. It also ranges across 1968 America.",
      page: "bookstore.html",
      srcUrl: "https://www.harvard.com/book/9781982166762",
      src: "Avid Reader Press / Simon & Schuster description (via Harvard Book Store): \"Atlantic City played host ... the boardwalk became a site of vigorously contested ideas\"; Elaine Weiss blurb (\"the Atlantic City boardwalk in late summer 1968\"); Kirkus (starred review). The book also covers wider 1968 politics, which are not pinned." }
  ]},
  { id: "ionian-islands", name: "Ithaca and the Ionian Islands, Greece", lng: 20.65, lat: 38.30, area: true, cc: "GR", cont: "Europe", reg: ["ithaca", "ithaki", "ionian islands", "ionian sea", "kefalonia", "cephalonia", "greece"], books: [
    { title: "The Odyssey", author: "Homer", isbn: "9780140268867", cover: "atlas/cover-the-odyssey.jpg",
      setting: "Ithaca, Odysseus's island home, in the Ionian Sea", note: "The poem ranges across the Mediterranean, and the pin marks only the home he is trying to reach. Scholars still debate exactly which modern island Homer's Ithaca is, so the ring covers the Ionian group.",
      page: "bookstore.html",
      srcUrl: "https://en.wikipedia.org/wiki/Ithaca_(island)",
      src: "Wikipedia (Ithaca (island)): Odysseus's home in the Odyssey; modern Ithaki is the traditional identification, with Lefkada and Paliki (Kefalonia) proposed as alternatives; HISTORY.com, \"Is the Island of Ithaca in The Odyssey a Real Place?\"; Perseus / Princeton Encyclopedia of Classical Sites (Ithaca, Greece). The other places in the poem are not pinned." }
  ]},
  { id: "berlin", name: "Berlin, Germany", lng: 13.4050, lat: 52.5200, area: false, cc: "DE", cont: "Europe", reg: ["berlin", "germany", "weimar", "weimar republic"], books: [
    { title: "Destiny Express", author: "Howard A. Rodman", isbn: "9781644285534", cover: "atlas/cover-destiny-express.jpg",
      setting: "Berlin, from the last day of February 1933: the film director Fritz Lang and the screenwriter Thea von Harbou as the Nazis take power", note: "Howard Rodman's first novel. He also wrote The Great Eastern, which is on this map in the North Atlantic.",
      srcUrl: "https://howardrodman.com/destiny-express/",
      src: "Howard Rodman's own book page for Destiny Express (\"Berlin, the last day of February, 1933 ... across the grid of Berlin\"). Cover from howardrodman.com." }
  ]}
  ,{ id: "lower-manhattan", name: "William Street, Lower Manhattan, New York", lng: -74.0083, lat: 40.7063, area: true, cc: "US", cont: "North America", reg: ["lower manhattan", "william street", "financial district", "manhattan", "new york", "new york city", "nyc"], books: [
    { title: "A Washington Irving Sketch Book: Reflections on an American Writer", author: "Phillip Lopate", year: 2026, isbn: "9780691284439", cover: "atlas/cover-washington-irving-sketch-book.jpg",
      setting: "Irving's New York City, from his family's home and shop on William Street in Lower Manhattan", note: "Nonfiction sketches of the writer. The book also follows Irving to the Hudson River Valley and Europe; only his New York beginnings are pinned.",
      page: "book-washington-irving-sketch-book.html",
      srcUrl: "https://www.kirkusreviews.com/book-reviews/phillip-lopate/a-washington-irving-sketch-book/",
      src: "Kirkus Reviews (names Irving's \"beloved hometown, New York City\" and his family's home and shop on William Street in Lower Manhattan); Princeton University Press book page. The pin sits near William Street, not at an exact address. The other places in the book are not pinned." }
  ]},
  { id: "brownsville-matamoros", name: "Brownsville, Texas, and Matamoros, Mexico", lng: -97.4975, lat: 25.9017, area: true, cc: "US", cont: "North America", reg: ["brownsville", "matamoros", "heroica matamoros", "rio grande", "rio grande valley", "cameron county", "texas", "tx", "tamaulipas", "mexico"], books: [
    { title: "Rewriting American Architecture: Contesting the Myths of National Culture", author: "Charles L. Davis II, Kathryn E. Holliday and Joanna Merwood-Salisbury (eds.)", year: 2026, isbn: "9781477334171", cover: "atlas/cover-rewriting-american-architecture.jpg",
      setting: "Essays on the border cities of Brownsville, Texas, and Matamoros, Tamaulipas, in the nineteenth century (chapter 9)", note: "Nonfiction. A collection of 20 essays with no single setting. The pin marks only the places one chapter studies, so read it as essays on this border.",
      page: "book-rewriting-american-architecture.html",
      srcUrl: "https://utpress.utexas.edu/9781477334171/",
      src: "University of Texas Press book page (table of contents) and the publisher's review copy of the book (chapter 9, on Brownsville, Texas, and Heroica Matamoros, Tamaulipas). The book's other chapters are not pinned." }
  ]},
  { id: "austin", name: "Austin, Texas", lng: -97.7431, lat: 30.2672, area: false, cc: "US", cont: "North America", reg: ["austin", "travis county", "texas", "tx"], books: [
    { title: "Rewriting American Architecture: Contesting the Myths of National Culture", author: "Charles L. Davis II, Kathryn E. Holliday and Joanna Merwood-Salisbury (eds.)", year: 2026, isbn: "9781477334171", cover: "atlas/cover-rewriting-american-architecture.jpg",
      setting: "Essays on nineteenth-century Austin, Texas, and the Mason family of builders (chapter 4)", note: "Nonfiction. A collection of 20 essays with no single setting. The pin marks only the place one chapter studies, so read it as essays on Austin.",
      page: "book-rewriting-american-architecture.html",
      srcUrl: "https://utpress.utexas.edu/9781477334171/",
      src: "University of Texas Press book page (table of contents) and the publisher's review copy of the book (chapter 4, on the Mason family, builders in Austin, Texas). The book's other chapters are not pinned." }
  ]},
  { id: "bronzeville-chicago", name: "South Side Community Art Center, Bronzeville, Chicago", lng: -87.6227, lat: 41.8246, area: false, cc: "US", cont: "North America", reg: ["bronzeville", "south side", "south side community art center", "sscac", "3831 south michigan avenue", "michigan avenue", "chicago", "cook county", "illinois", "il"], books: [
    { title: "Black Designers in Chicago: Culture and Community in the Twentieth Century", author: "Chris Dingwall, David Hartt and Daniel Schulman (eds.)", year: 2026, isbn: "9780226830551", cover: "atlas/cover-black-designers-in-chicago.jpg",
      setting: "Chicago's South Side, where the South Side Community Art Center at 3831 South Michigan Avenue anchored generations of Black designers", note: "Nonfiction. An illustrated history of Black design across twentieth-century Chicago. The pin marks the art center the book returns to, not every place it covers.",
      page: "book-black-designers-in-chicago.html",
      srcUrl: "https://press.uchicago.edu/ucp/books/book/chicago/B/bo262165038.html",
      src: "University of Chicago Press book page (Black designers \"helped to build community institutions such as the South Side Community Art Center\") and the publisher's review copy of the book (Jacqueline Goldsby's essay gives the center's site at 3831 South Michigan Avenue). The book's other places are not pinned." }
  ]},
  { id: "savannah", name: "Savannah, Georgia", lng: -81.0921, lat: 32.0790, area: true, cc: "US", cont: "North America", reg: ["savannah", "chatham county", "georgia", "ga", "savannah historic district"], books: [
    { title: "Learning from Savannah: From Ideal City to Elastic Urbanism", author: "David W. Gobel and Robin B. Williams", year: 2026, isbn: "9780820374604", cover: "atlas/cover-learning-from-savannah.jpg",
      setting: "Savannah, Georgia: the city's town plan of wards and squares, and the buildings and landscape it shaped", note: "Nonfiction. A history of the Savannah plan and the city's architecture. The pin sits on the historic town, not an exact address.",
      page: "book-learning-from-savannah.html",
      srcUrl: "https://www.ugapress.org/9780820374604/learning-from-savannah/",
      src: "University of Georgia Press book page (\"the history of Savannah's famed urban plan and the history of the city's architecture\") and the publisher's review copy of the book." }
  ]},
  { id: "lowell", name: "Lowell, Massachusetts", lng: -71.3085, lat: 42.6414, area: false, cc: "US", cont: "North America", reg: ["lowell", "middlesex county", "massachusetts", "ma", "new england"], books: [
    { title: "Big American Writer: The Bilingual Jack Kerouac", author: "Jean-Christophe Cloutier", year: 2026, isbn: "9780231222457", cover: "atlas/cover-big-american-writer.jpg",
      setting: "Lowell, Massachusetts, where Jack Kerouac grew up in a French-speaking home", note: "Nonfiction. A study of Kerouac as a bilingual French Canadian writer. Only his Lowell upbringing is pinned.",
      page: "book-big-american-writer.html",
      srcUrl: "https://cup.columbia.edu/book/big-american-writer/9780231222457/",
      src: "Columbia University Press book page (Kerouac \"was raised in a French-speaking home in Lowell, Massachusetts\"). The book's other places are not pinned." }
  ]},
  { id: "east-seventh-street", name: "64 East Seventh Street, East Village, New York", lng: -73.9871, lat: 40.7273, area: false, cc: "US", cont: "North America", reg: ["east village", "east seventh street", "east 7th street", "64 east seventh street", "lower east side", "manhattan", "new york", "new york city", "nyc"], books: [
    { title: "The Night Before: Essays on Music, Comics, and Culture", author: "David Hajdu", year: 2026, isbn: "9780231225168", cover: "atlas/cover-the-night-before.jpg",
      setting: "64 East Seventh Street in the East Village: the essay of that name tells the life of this one building", note: "Nonfiction. A collection of essays with no single setting. The pin marks only the building one essay is about.",
      page: "book-the-night-before.html",
      srcUrl: "https://cup.columbia.edu/book/the-night-before/9780231225168/",
      src: "Columbia University Press book page (table of contents: \"64 East Seventh Street\") and the publisher's advance copy of the book (the essay is a history of the building). The book's other places are not pinned." }
  ]},
  { id: "bogota", name: "Bogotá, Colombia", lng: -74.0721, lat: 4.7110, area: false, cc: "CO", cont: "South America", reg: ["bogota", "bogotá", "colombia"], books: [
    { title: "Pretend You’re Dead and I Carry You", author: "Julián Delgado Lopera", year: 2026, isbn: "9781324097204", cover: "atlas/cover-pretend-youre-dead-and-i-carry-you.jpg",
      setting: "Bogotá in the 1990s, from a dreary apartment to the city’s queer underground", note: "A 2026 National Book Award finalist for Fiction.",
      page: "book-pretend-youre-dead-and-i-carry-you.html",
      srcUrl: "https://www.harvard.com/book/9781324097204",
      src: "Publisher’s description (Liveright, via Harvard Book Store): \"a dreary Bogotá apartment\", \"Bogotá’s queer underground\"; book-pretend-youre-dead-and-i-carry-you.html (\"Bogotá in the 1990s\")" }
  ]},
  { id: "miami", name: "Miami, Florida", lng: -80.1918, lat: 25.7617, area: false, cc: "US", cont: "North America", reg: ["miami", "miami-dade", "florida", "fl"], books: [
    { title: "Dèy", author: "Edwidge Danticat", year: 2026, isbn: "9780593803523", cover: "atlas/cover-dey.jpg",
      setting: "Miami, with family still in Haiti", note: "A 2026 National Book Award finalist for Fiction.",
      page: "book-dey.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/768725/dey-by-edwidge-danticat/",
      src: "Penguin Random House book page: \"Magnolia, a successful Haitian American real estate agent in Miami\"" }
  ]},
  { id: "florida", name: "Florida, USA", lng: -82.4, lat: 29.2, area: true, cc: "US", cont: "North America", reg: ["florida", "fl"], books: [
    { title: "Mad Eden", author: "Morgan Thomas", year: 2026, isbn: "9780374620158", cover: "atlas/cover-mad-eden.jpg",
      setting: "A ramshackle cabin in a secluded stretch of Florida (the book doesn’t say where)", note: "A debut novel and a 2026 National Book Award finalist for Fiction.",
      page: "book-mad-eden.html",
      srcUrl: "https://www.mcdbooks.com/books/mad-eden",
      src: "MCD Books / FSG publisher's description: \"a ramshackle cabin in a secluded stretch of Florida\". No town is named, so this is an area pin." }
  ]},
  { id: "dakar", name: "Dakar, Senegal", lng: -17.4677, lat: 14.7167, area: false, cc: "SN", cont: "Africa", reg: ["dakar", "senegal"], books: [
    { title: "Pure Men", author: "Mohamed Mbougar Sarr (translated by Lara Vergnaud)", year: 2026, isbn: "9781635424706", cover: "atlas/cover-pure-men.jpg",
      setting: "Dakar, and the hidden side of the city", note: "A 2026 National Book Award finalist for Translated Literature.",
      page: "book-pure-men.html",
      srcUrl: "https://otherpress.com/product/pure-men-9781635424706/",
      src: "Other Press book page: \"A viral video makes the rounds in Dakar\"; \"he explores a hidden side of Dakar\"" }
  ]},
  { id: "sicily", name: "Sicily, Italy", lng: 14.2, lat: 37.55, area: true, cc: "IT", cont: "Europe", reg: ["sicily", "sicilia", "italy"], books: [
    { title: "Beginning Middle End", author: "Valeria Luiselli", year: 2026, isbn: "9798217208319", cover: "atlas/cover-beginning-middle-end.jpg",
      setting: "A stormy summer in Sicily, near the ancient ruins of a great-grandmother’s archaeological dig", note: "A 2026 National Book Award finalist for Fiction.",
      page: "book-beginning-middle-end.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/815828/beginning-middle-end-by-valeria-luiselli/",
      src: "Penguin Random House book page: \"They’ve landed in Sicily, near the ancient ruins where the mother’s grandmother worked long ago on an archaeological dig\". The ruins are not named, so this is an area pin." }
  ]},
  { id: "cairo", name: "Cairo, Egypt", lng: 31.2357, lat: 30.0444, area: false, cc: "EG", cont: "Africa", reg: ["cairo", "egypt"], books: [
    { title: "Huna", author: "Abdelrahman ElGendy", year: 2026, isbn: "9798217153602", cover: "atlas/cover-huna.jpg",
      setting: "Cairo in 2013, then six years in Egypt’s prisons", note: "Memoir. A debut and the 2026 National Book Award winner for Nonfiction.",
      page: "book-huna.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/799613/huna-by-abdelrahman-elgendy/",
      src: "Penguin Random House book page: \"seventeen-year-old Abdelrahman ElGendy was a budding student activist in Cairo\"; six years as a political prisoner" }
  ]},
  { id: "gaza", name: "Gaza", lng: 34.40, lat: 31.42, area: true, cc: "PS", cont: "Asia", reg: ["gaza", "gaza strip", "palestine"], books: [
    { title: "Your Presence Is a Danger to Your Life", author: "Samar Yazbek (translated by Leri Price)", year: 2026, isbn: "9781635426120", cover: "atlas/cover-your-presence-is-a-danger-to-your-life.jpg",
      setting: "Survivors from Gaza, in their own words (many were interviewed in Doha in 2024)", note: "Nonfiction. A 2026 National Book Award finalist for Translated Literature.",
      page: "book-your-presence-is-a-danger-to-your-life.html",
      srcUrl: "https://otherpress.com/product/your-presence-is-a-danger-to-your-life-9781635426120/",
      src: "Other Press book page: \"Samar Yazbek met with hundreds of survivors from Gaza\"; book-your-presence-is-a-danger-to-your-life.html (many receiving treatment in Doha)" }
  ]},
  { id: "safad", name: "Safad (Safed), Galilee", lng: 35.4960, lat: 32.9646, area: false, cc: "IL", cont: "Asia", reg: ["safad", "safed", "tzfat", "galilee", "palestine", "israel"], books: [
    { title: "Paradiso 17", author: "Hannah Lillith Assadi", year: 2026, isbn: "9780593804056", cover: "atlas/cover-paradiso-17.jpg",
      setting: "Safad, Palestine, on the edge of the 1948 Nakba, then Kuwait, a small Italian university town, New York and the Arizona desert", note: "Pinned where Sufien’s life begins. The 2026 National Book Award winner for Fiction.",
      page: "book-paradiso-17.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/776855/paradiso-17-by-hannah-lillith-assadi/",
      src: "Penguin Random House book page: \"Raised in Safad on the precipice of the 1948 Nakba\"; later Kuwait, a small Italian university town, New York and Arizona" }
  ]},
  { id: "london-black-bag", name: "London, England (today)", lng: -0.1180, lat: 51.5230, area: true, cc: "GB", cont: "Europe", reg: ["london", "greater london", "england"], books: [
    { title: "Black Bag", author: "Luke Kennard", year: 2026, isbn: "9781638933380", cover: "atlas/cover-black-bag.jpg",
      setting: "Contemporary London: a grotty flat and a university lecture hall", note: "A campus novel. Shortlisted for the 2026 Booker Prize.",
      page: "book-black-bag.html",
      srcUrl: "https://thebookerprizes.com/the-booker-library/books/black-bag",
      src: "The Booker Prizes book page, judges' citation: \"How does an aspiring actor survive in contemporary London\". The university is not named, so this is an area pin." }
  ]},
  /* ---- LA Times "10 books to read in November" (Nov 2, 2026), the picks with a sourced setting ---- */
  { id: "pimlico", name: "Pimlico, London, England", lng: -0.1334, lat: 51.4893, area: true, cc: "GB", cont: "Europe", reg: ["pimlico", "westminster", "london", "greater london", "england", "ireland", "dublin"], books: [
    { title: "Stations", author: "Louise Kennedy", year: 2026, isbn: "9780593714607", cover: "atlas/cover-stations.jpg",
      setting: "A squat in Pimlico, London, in the 1980s, after a girlhood in a small town south of Dublin", note: "Pinned at the Pimlico squat where Róisín finds Red. A novel of first love and regret. Riverhead.",
      page: "bookstore.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/735417/stations-by-louise-kennedy/",
      src: "Penguin Random House book page: \"In 1980s Ireland\" ... \"Róisín tracks down Red and moves into his Pimlico squat\"; Publishers Weekly review (\"her small town south of Dublin\")" }
  ]},
  { id: "glacier-national-park", name: "Glacier National Park, Montana", lng: -113.7870, lat: 48.7596, area: true, cc: "US", cont: "North America", reg: ["glacier national park", "montana", "rocky mountains", "alberta"], books: [
    { title: "A Glacier's Guide to Dying", author: "Michelle Porter", year: 2026, isbn: "9781523538003", cover: "atlas/cover-a-glaciers-guide-to-dying.jpg",
      setting: "A glacier in Glacier National Park, Montana, as wildfires rage, after a bus ride down from Alberta", note: "A young Métis man hunts for his missing father and hears the glacier speak. Algonquin Books.",
      page: "bookstore.html",
      srcUrl: "https://www.kirkusreviews.com/book-reviews/michelle-porter/a-glaciers-guide-to-dying/",
      src: "Kirkus review: \"A young Métis man from Alberta winds up trekking a glacier in Montana\" ... \"the two men wind up in Glacier National Park, where wildfires rage\"; LA Times, Nov 2, 2026 (uncle in Montana)" }
  ]},
  { id: "richland-ohio", name: "Rural Ohio, USA (Richland is made up)", lng: -82.9071, lat: 40.4173, area: true, cc: "US", cont: "North America", reg: ["ohio", "richland", "midwest"], books: [
    { title: "Monsters of Ohio", author: "John Scalzi", year: 2026, isbn: "9780765389039", cover: "atlas/cover-monsters-of-ohio.jpg",
      setting: "Richland, a made-up small farm town in rural Ohio whose biggest employer is closing", note: "Sci-fi with tentacles and small-town resistance. Richland is made up, so this is an area pin. Tor Books.",
      page: "bookstore.html",
      srcUrl: "https://torpublishinggroup.com/monsters-of-ohio/?format=hardback&isbn=9780765389039",
      src: "Tor Publishing Group book page: \"Welcome to Richland, Ohio\"; Kirkus review: \"the story's fictional town\" sits in the rural Ohio county where Scalzi lives" }
  ]},
  { id: "lagos", name: "Lagos, Nigeria", lng: 3.3792, lat: 6.5244, area: true, cc: "NG", cont: "Africa", reg: ["lagos", "nigeria", "west africa"], books: [
    { title: "This Impossible Life", author: "Chinelo Okparanta", year: 2026, isbn: "9780358650171", cover: "atlas/cover-this-impossible-life.jpg",
      setting: "Lagos, Nigeria, from 1993, then New York City and Italy", note: "Pinned where Alohan and Ivie's story begins. A saga of two orphaned siblings. Mariner Books.",
      page: "bookstore.html",
      srcUrl: "https://www.kirkusreviews.com/book-reviews/chinelo-okparanta/this-impossible-life/",
      src: "Kirkus review: \"a brother and sister raised in Lagos\" ... \"In 1993\"; later New York City and Italy. Publisher copy: \"from Nigeria to the United States to Italy\"" }
  ]},
  { id: "mekong-delta", name: "Mekong Delta, Vietnam", lng: 105.7800, lat: 10.0300, area: true, cc: "VN", cont: "Asia", reg: ["mekong delta", "mekong", "vietnam", "washington", "washington dc"], books: [
    { title: "27 Knots", author: "Martin J. Smith", year: 2026, isbn: "9798337209531", cover: "atlas/cover-27-knots.jpg",
      setting: "The Mekong Delta during the Vietnam War, then Washington, DC, fifty years later", note: "Pinned on the river where Vance served with the Mobile Riverine Force. A thriller. Open Road Media.",
      page: "bookstore.html",
      srcUrl: "https://openroadmedia.com/ebook/27-knots/9798337209524",
      src: "Open Road Media book page: \"sent down the Mekong Delta on a napalm boat as part of the Mobile Riverine Force\" ... \"Fifty years later, lured to Washington, DC\"" }
  ]},
  /* ---- Backlist & midlist from our shelves (Nov 3, 2026): great books keep finding readers long after launch ---- */
  { id: "peterborough-ontario", name: "Peterborough, Ontario, Canada", lng: -78.3197, lat: 44.3091, area: true, cc: "CA", cont: "North America", reg: ["peterborough", "ontario", "canada"], books: [
    { title: "Dark Rides", author: "Derek McCormack", year: 1996, cover: "atlas/cover-dark-rides.jpg",
      setting: "Peterborough, Ontario, in 1952: haunted hayrides, a joke shop and honky-tonks in a small Canadian city", note: "Linked stories its publisher calls \"like the best carnival dark ride you've ever been on.\" First published in 1996; the 30th anniversary edition is from Pilot Press, a small press.",
      page: "bookstore.html",
      srcUrl: "https://www.taddlecreekmag.com/above-snakes",
      src: "Taddle Creek: \"Dark Rides is set in Peterborough in 1952\"; Pilot Press catalogue: \"gay teenagers growing up in a small city in Canada in the 1950s\"" }
  ]},
  { id: "skies-over-france", name: "Skies over France, World War I (the Sopwith Camel is a doghouse)", lng: 2.8, lat: 49.9, area: true, cc: "FR", cont: "Europe", reg: ["france", "western front", "somme", "picardy", "europe"], books: [
    { title: "Snoopy and the Red Baron", author: "Charles M. Schulz", year: 1966, isbn: "9781787742727", cover: "atlas/cover-snoopy-and-the-red-baron.jpg",
      setting: "The skies over France in World War I, flown from atop Snoopy's doghouse, then behind enemy lines and back to base", note: "The doghouse is a Sopwith Camel, the enemy is the Red Baron, and the war is all in Snoopy's head. An area pin. First published 1966.",
      page: "bookstore.html",
      srcUrl: "https://www.enotes.com/topics/charles-m-onroe-schulz/criticism/clarence-petersen",
      src: "Clarence Petersen, Book World, Chicago Tribune (Aug. 10, 1969): \"his doghouse is the Sopwith Camel\" ... \"Snoopy under anti-aircraft fire over France\"" }
  ]},
  { id: "jazz-age-new-york", name: "New York City in the Jazz Age", lng: -73.9855, lat: 40.7580, area: true, cc: "US", cont: "North America", reg: ["new york", "new york city", "manhattan", "nyc"], books: [
    { title: "The Wild Party", author: "Joseph Moncure March, drawings by Art Spiegelman", year: 1928, isbn: "9780375706431", cover: "atlas/cover-the-wild-party.jpg",
      setting: "Queenie's studio apartment in Jazz Age New York, over one long night of a party", note: "A 1928 ballad-novel, promptly banned in Boston, here with Art Spiegelman's drawings. An area pin: the flat's address isn't given. Pantheon.",
      page: "bookstore.html",
      srcUrl: "https://archive.nytimes.com/www.nytimes.com/books/99/07/25/nnp/moncure-wild.html",
      src: "The New York Times review: \"the book of a young man eagerly slumming in Jazz Age New York\" ... \"That night they throw a party\"" }
  ]},
  { id: "north-shore-oahu", name: "North Shore, Oahu, Hawaii", lng: -158.0530, lat: 21.6650, area: true, cc: "US", cont: "North America", reg: ["north shore", "oahu", "hawaii", "pipeline", "pacific"], books: [
    { title: "Welcome to Paradise, Now Go to Hell", author: "Chas Smith", year: 2013, isbn: "9780062202536", cover: "atlas/cover-welcome-to-paradise-now-go-to-hell.jpg",
      setting: "Oahu's North Shore in winter, when the best surfers in the world converge on the Banzai Pipeline", note: "Nonfiction about surf culture on its most famous coast. HarperCollins.",
      page: "bookstore.html",
      srcUrl: "https://www.kirkusreviews.com/book-reviews/chas-smith/welcome-to-paradise-now-go-to-hell/",
      src: "Kirkus review: \"a hip exposé of Hawaii's North Shore surfing culture\" ... \"the best surfers in the world converge on Oahu's North Shore\"" }
  ]},
  { id: "mississippi-river", name: "The Mississippi River", lng: -91.3500, lat: 39.7000, area: true, cc: "US", cont: "North America", reg: ["mississippi river", "mississippi", "missouri", "illinois", "midwest"], books: [
    { title: "James", author: "Percival Everett", year: 2024, isbn: "9780385550369", cover: "atlas/cover-james.jpg",
      setting: "A raft on the antebellum Mississippi River, as Jim runs from being sold, with Huck alongside", note: "Huckleberry Finn told by Jim. An area pin on the river. Winner of the Pulitzer Prize. Doubleday.",
      page: "bookstore.html",
      srcUrl: "https://www.kirkusreviews.com/book-reviews/percival-everett/james/",
      src: "Kirkus review: \"the Black slave with whom the boy escapes via raft on the Mississippi River\" ... \"an antebellum wilderness\"" }
  ]},
  { id: "bucharest", name: "Bucharest, Romania", lng: 26.1025, lat: 44.4268, area: true, cc: "RO", cont: "Europe", reg: ["bucharest", "romania", "eastern europe"], books: [
    { title: "Solenoid", author: "Mircea Cărtărescu (translated by Sean Cotter)", year: 2022, isbn: "9781646052028", cover: "atlas/cover-solenoid.jpg",
      setting: "Bucharest, where solenoids hum hidden under the back alleys and tunnels of the city", note: "A teacher who wanted to be a writer keeps a diary that spirals into a cosmos. Deep Vellum, a small press.",
      page: "bookstore.html",
      srcUrl: "https://www.kirkusreviews.com/book-reviews/mircea-cartarescu/solenoid/",
      src: "Kirkus review: \"It's not the only solenoid hidden away in the back alleys and tunnels of Bucharest\"" }
  ]},
  { id: "dutch-countryside", name: "Dutch countryside, Netherlands", lng: 6.4, lat: 52.4, area: true, cc: "NL", cont: "Europe", reg: ["netherlands", "holland", "dutch countryside", "europe"], books: [
    { title: "The Safekeep", author: "Yael van der Wouden", year: 2024, isbn: "9781668034354", cover: "atlas/cover-the-safekeep.jpg",
      setting: "An old family house in the Dutch countryside in the summer of 1961", note: "Isabel's ordered life comes apart when her brother Louis's girlfriend, Eva, comes to stay. An area pin: the village isn't named. Avid Reader Press.",
      page: "bookstore.html",
      srcUrl: "https://www.kirkusreviews.com/book-reviews/yael-van-der-wouden/the-safekeep/",
      src: "Kirkus review: \"Two women spend a fraught summer together in the Dutch countryside\" ... \"opens in 1961 in the Netherlands\"" }
  ]},
  { id: "gyula", name: "Gyula, Hungary (the town is unnamed)", lng: 21.2784, lat: 46.6473, area: true, cc: "HU", cont: "Europe", reg: ["gyula", "bekes", "hungary", "eastern europe"], books: [
    { title: "Baron Wenckheim's Homecoming", author: "László Krasznahorkai (translated by Ottilie Mulzet)", year: 2019, isbn: "9780811239707", cover: "atlas/cover-baron-wenckheims-homecoming.jpg",
      setting: "An unnamed Hungarian town near the Romanian border, a lightly fictionalised Gyula, as a baron whose casino debts catch up with him comes home from Argentina", note: "The town is never named, so this is an area pin. New Directions.",
      page: "bookstore.html",
      srcUrl: "https://www.thesaturdaypaper.com.au/culture/books/2020/02/29/baron-wenckheims-homecoming/15804756009327",
      src: "The Saturday Paper: \"The unnamed town is a lightly fictionalised version of Gyula, a city of some 30,000 souls in Békés County, near the Romanian border\"; Kirkus review: he \"returns to the countryside haunts of his youth\"" }
  ]},
  { id: "pittsburgh", name: "Pittsburgh, Pennsylvania", heading: "Dummy", sub: "A comics and arts magazine edited and published by John Kelly · Pittsburgh, Pennsylvania", cardBy: "A comics and arts magazine edited and published by John Kelly · Pittsburgh, Pennsylvania", desc: "Dummy, the comics and arts magazine edited and published by John Kelly in Pittsburgh, is pinned on the Book & Shores Literary Atlas: issues #1 and #2, with sources cited.", lng: -79.9959, lat: 40.4406, area: false, cc: "US", cont: "North America", reg: ["pittsburgh", "pennsylvania", "pa", "steel city"], books: [
    { title: "Dummy Magazine #1", author: "John Kelly, editor and publisher", cover: "atlas/cover-dummy-1.jpg",
      setting: "Pittsburgh, where Dummy, a comics and arts magazine, is edited and published", note: "Dummy is a comics and arts magazine with a deep affection for art and its makers. Each issue looks closely at creative process, historical material and rarely seen images. Issue #1: The Art of Pee-wee’s Playhouse. Book and Shores, an independent bookstore, pins Dummy with gratitude for its contribution to the literary arts. Image courtesy Dummy.",
      page: "bookstore.html",
      srcUrl: "https://www.dummyzine.com/about-dummy",
      src: "Copacetic Comics (\"edited and published right here in Pittsburgh, PA\"), https://copaceticcomics.com/comics/dummy-2; The Comics Journal author page for John Kelly (Dummy's publisher, lives in Pittsburgh), https://www.tcj.com/author/john-kelly/" },
    { title: "Dummy Magazine #2", author: "John Kelly, editor and publisher", cover: "atlas/cover-dummy-2.jpg",
      setting: "Pittsburgh, where Dummy, a comics and arts magazine, is edited and published", note: "The comics and arts magazine’s second issue, whose cover asks: Parody or Piracy? Image courtesy Dummy.",
      page: "bookstore.html",
      srcUrl: "https://www.dummyzine.com/about-dummy",
      src: "Copacetic Comics (\"edited and published right here in Pittsburgh, PA\"), https://copaceticcomics.com/comics/dummy-2; The Comics Journal author page for John Kelly (Dummy's publisher, lives in Pittsburgh), https://www.tcj.com/author/john-kelly/" }
  ]}
  ,{ id: "village-gate", name: "The Village Gate, Greenwich Village, New York", lng: -74.0003, lat: 40.7290, area: false, cc: "US", cont: "North America", reg: ["village gate", "greenwich village", "bleecker street", "manhattan", "new york", "new york city", "nyc"], books: [
    { title: "Don't Let Me Be Misunderstood", author: "W. Jason Miller", year: 2026, isbn: "9781469698212", cover: "atlas/cover-dont-let-me-be-misunderstood.jpg",
      setting: "New York in the 1960s, where Langston Hughes and Nina Simone became close friends; Hughes left a play after its first act to hear her at the Village Gate on April 3, 1961",
      note: "Nina Simone, Langston Hughes and the Birth of Black Power. A Booklist and Library Journal starred review. Cover courtesy University of North Carolina Press.",
      page: "book-dont-let-me-be-misunderstood.html", srcUrl: "https://theconversation.com/nina-simone-langston-hughes-and-their-forgotten-creative-collaboration-290878",
      src: "W. Jason Miller in The Conversation (Simone moved to New York in 1959; the two visited each other's homes; she performed at the Village Gate in Greenwich Village); Backlash Blues timeline, https://www.backlash-blues.com/timeline (Hughes left Genet's The Blacks after the first act to watch Simone at the Village Gate, April 3, 1961)" }
  ]}
,
  { id: "paris-image-of-her", name: "Paris, France", lng: 2.3522, lat: 48.8566, area: false, cc: "FR", cont: "Europe", reg: ["paris", "ile-de-france", "france"], books: [
    { title: "The Image of Her", author: "Simone de Beauvoir", year: 1966, isbn: "9780300287172", cover: "weekly-the-image-of-her.jpg",
      setting: "Paris in the 1960s, where Laurence, an advertising copywriter, lives among the Parisian bourgeoisie", note: "Beauvoir's final novel (1966), translated by Lauren Elkin. Yale University Press.",
      page: "book-the-image-of-her.html", srcUrl: "https://yalebooks.yale.edu/book/9780300287172/the-image-of-her/",
      src: "Yale University Press book page (\"the trappings of 1960s Parisian bourgeoisie\"; Laurence's career as an advertising copywriter); Waterstones / Vintage blurb (\"weekdays in Paris\")" },
    { title: "The Contessa", author: "Benedetta Craveri, tr. Alex Andriesse", year: 2026, isbn: "9798896230465", cover: "IMG_2780.jpg",
      setting: "Paris, where Virginia, Countess of Castiglione, was sent to persuade Napoleon III to support Italian unification", note: "A biography. New York Review Books. The countess was already renowned in Italy; this pin marks Paris, the assignment the publisher places at the center of the story.",
      page: "bookstore.html",
      srcUrl: "https://www.nyrb.com/products/the-contessa",
      src: "New York Review Books book page (\"Eighteen years old when Victor Emmanuel I sent her to Paris on a special assignment\"; \"Her entrance into the haut monde of Paris\")" }
  ]}
  ,{ id: "london-school-of-night", name: "London, England (1985)", lng: -0.1276, lat: 51.5072, area: true, cc: "GB", cont: "Europe", reg: ["london", "greater london", "england"], books: [
    { title: "The School of Night", author: "Karl Ove Knausgaard", year: 2026, isbn: "9780593832820", cover: "weekly-school-of-night.jpg",
      setting: "London, 1985: Kristian Hadeland is a photography student who meets an eccentric Dutch artist", note: "A 2026 National Book Award finalist for Translated Literature, and a Book & Shores Weekly Reads pick (Oct 25, 2026). The New York retrospective later in the novel is not pinned.",
      page: "book-the-school-of-night.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/760316/the-school-of-night-by-karl-ove-knausgaard/",
      src: "book-the-school-of-night.html (\"London, 1985. Kristian Hadeland, a photography student\"); Penguin Random House book page (London, 1985)" }
  ]}
  ,{ id: "szonden-oder", name: "Szonden, on the Oder (Prussia)", lng: 14.5506, lat: 52.3412, area: true, cc: "PL", cont: "Europe", reg: ["szonden", "oder", "prussia", "poland", "oder river"], books: [
    { title: "Centroeuropa", author: "Vicente Luis Mora", year: 2026, isbn: "9781954276529", cover: "weekly-centroeuropa.jpg",
      setting: "Szonden, a small Prussian town on the Oder River in the 1820s (in what is now Poland): Redo Hauptshammer digs to bury his wife and finds frozen soldiers", note: "The 2026 National Book Award winner for Translated Literature, and a Book & Shores Weekly Reads pick (Oct 25, 2026). Szonden is the novel's town; the pin sits on the Oder near Frankfurt (Oder).",
      page: "book-centroeuropa.html",
      srcUrl: "https://www.kirkusreviews.com/book-reviews/vicente-luis-mora/centroeuropa/",
      src: "Kirkus Reviews (\"the Prussian village of Szonden on the banks of the Oder River in the 1820s\"); Bellevue Literary Press book page; Complete Review (\"on the Oder (in what is now Poland)\")" }
  ]}
  ,{ id: "jakarta-thousand-hells", name: "Jakarta, Indonesia", lng: 106.8456, lat: -6.2088, area: true, cc: "ID", cont: "Asia", reg: ["jakarta", "indonesia", "java"], books: [
    { title: "Night of a Thousand Hells", author: "Intan Paramaditha", year: 2026, isbn: "9798889662129", cover: "weekly-night-of-a-thousand-hells.jpg",
      setting: "Jakarta, after a suicide bombing by the youngest of three Indonesian sisters; the novel also moves through the United States and Australia", note: "A 2026 National Book Award finalist for Translated Literature, and a Book & Shores Weekly Reads pick (Oct 25, 2026). The pin marks Jakarta; the other countries are not pinned.",
      page: "book-night-of-a-thousand-hells.html",
      srcUrl: "https://www.europaeditions.co.uk/book/9781787706644/night-of-a-thousand-hells",
      src: "Europa Editions (\"Set across Indonesia, the United States, and Australia\"); Foreword Reviews (Mutiara in Indonesia; Maya in New York, then returns to Jakarta)" }
  ]}

  ,{ id: "haight-ashbury-715", name: "715 Ashbury Street, Haight-Ashbury, San Francisco", lng: -122.4470, lat: 37.7687, area: false, cc: "US", cont: "North America", reg: ["haight-ashbury", "haight ashbury", "ashbury", "ashbury street", "715 ashbury", "san francisco", "california", "bay area"], books: [
    { title: "California Dreams: The Art of Stanley Mouse", author: "Stanley Mouse Miller", year: 2015, isbn: "9781593765460", cover: "atlas/cover-california-dreams.jpg",
      setting: "715 Ashbury Street in Haight-Ashbury, San Francisco, where Stanley Mouse and Alton Kelley lived and made posters in 1966–67, across the street from the Grateful Dead at 710 Ashbury", note: "Art book. A career-spanning collection of Mouse's psychedelic posters, album covers and later fine art. The pin marks the Haight-Ashbury house where Mouse and Kelley worked during the San Francisco poster scene the book covers; his Detroit hot-rod years and later work are not pinned.",
      page: "book-california-dreams.html",
      srcUrl: "https://softskull.com/books/california-dreams/",
      src: "Soft Skull Press book page (Mouse \"taking Haight-Ashbury by storm\" in San Francisco's counterculture renaissance); Vanity Fair, July 2012 (\"Kelley and Mouse made their posters at 715 Ashbury, across the street\"); Sotheby's (Mouse lived at 715 Ashbury across from the Dead); SF Planning / San Francisco Heritage Citywide Historic Context Statement for Counterculture (1965–1975), adopted 17 July 2024 (Mouse Studios at 715 Ashbury)" }
  ]},
  { id: "columbia-rmbl", name: "Rare Book and Manuscript Library, Columbia University, New York", lng: -73.9631, lat: 40.8064, area: false, cc: "US", cont: "North America", reg: ["columbia", "columbia university", "rare book and manuscript library", "rmbl", "butler library", "morningside heights", "manhattan", "new york", "new york city", "nyc"], books: [
    { title: "On Closeness: Minoritarian Method and Forms of Relation", author: "Olivia Michiko Gagnon", year: 2026, isbn: "9781479831067", cover: "atlas/cover-on-closeness.jpg",
      setting: "Columbia University's Rare Book and Manuscript Library in New York City, where Gagnon first encountered a 1915 lithograph by Inuk artist Nungusuituq in the Robert J. Flaherty Papers",
      note: "A study of closeness as method in contemporary art and performance. The pin marks the library where the book opens and later returns; it does not mark every place the chapters visit. Gagnon also writes from Vancouver and of growing up in Montréal, and spends time with artworks tied to Brooklyn, Providence Canyon in Georgia, Nunavik and Greenland.",
      page: "book-on-closeness.html",
      src: "book-on-closeness.html (Olivia Michiko Gagnon, On Closeness: Minoritarian Method and Forms of Relation, NYU Press, 2026, pp. 1–2, 160–163: Rare Book and Manuscript Library, Columbia University, New York City; Robert Joseph Flaherty Papers)" }
  ]}

  ,{ id: "seoul-korean-music", name: "Seoul, South Korea", lng: 126.9780, lat: 37.5665, area: true, cc: "KR", cont: "Asia", reg: ["seoul", "korea", "south korea", "korean music", "k-pop"], books: [
    { title: "Fighting for Your Right to Party", author: "Jung Wooyoung", year: 2026, cover: "weekly-fighting-for-your-right-to-party.jpg", page: "book-fighting-for-your-right-to-party.html",
      setting: "Korean popular music, 1967–2022, through 100 albums and songs and ten international collectors, DJs and writers", note: "Weekly Reads, Nov 15. The book covers Korean music, not one neighborhood, so this dashed ring marks Seoul, the country's capital, at city level. Poets & Punks is based in London and Seoul.",
      srcUrl: "https://www.poetsandpunks.com/shop/p/poetspunks-banju-and-anju-book-cn5sj-4r7sn",
      src: "Poets & Punks book page (\"explores Korean popular music through the perspectives of ten international collectors, DJs and writers\"; \"100 Korean albums and songs spanning 1967–2022\"); Poets & Punks About page (\"Based in London and Seoul\")" }
  ]}
  ,{ id: "tokyo-seoul-to-tokyo", name: "Tokyo, Japan", lng: 139.7671, lat: 35.6812, area: true, cc: "JP", cont: "Asia", reg: ["tokyo", "japan", "kanto"], books: [
    { title: "Walking in Place 3: Tokyo", author: "Mike Slack", isbn: "9781922545565", cover: "weekly-walking-in-place-3-tokyo.jpg", page: "book-walking-in-place-3-tokyo.html",
      setting: "Tokyo's streets, photographed on foot: \"identifiably Tokyo terrain\"", note: "Weekly Reads, Nov 15. Perimeter Editions. The dashed ring marks the city, not one street.",
      srcUrl: "https://perimetereditions.com/mike-slack-%E2%80%93-walking-in-place-3-tokyo",
      src: "Perimeter Editions book page (\"this is identifiably Tokyo terrain\"; \"the city folds in on itself to describe Tokyo's curious, utterly unique, ambience\")" },
    { title: "Mondo Tokyo: Dispatches from a Secret Japan", author: "Patrick Macias", year: 2024, isbn: "9781990823299", cover: "weekly-mondo-tokyo.jpg", page: "book-mondo-tokyo.html",
      setting: "Tokyo in the early 2000s and the ex-pats, weirdoes and dreamers who came looking for a stranger life", note: "Weekly Reads, Nov 15. Sutherland House. The dashed ring marks the city.",
      srcUrl: "https://sutherlandhousebooks.com/product/mondo-tokyo",
      src: "Sutherland House book page (\"Tokyo, in the early aughts, was a weird place\"; \"wide-eyed ex-pats, weirdoes, and dreamers who came to Tokyo\")" },
    { title: "Jazz Kissa: Japan's Greatest Listening Cafes", author: "Katsumasa Kusunose", cover: "weekly-jazz-kissa.jpg", page: "book-jazz-kissa.html",
      setting: "Japan's jazz listening cafes, \"from the heart of Tokyo to the most remote corners of the country\"", note: "Weekly Reads, Nov 15. ERG Media. The book travels across Japan; the pin sits in Tokyo, where the publisher starts.",
      srcUrl: "https://erg.media/pages/jazz-kissa",
      src: "ERG Media book page (\"From the heart of Tokyo to the most remote corners of the country, listening bars popularly known as Jazz Kissa have shaped Japanese musical culture since the 1940s\")" }
  ]}
  ,{ id: "tokyo-shinjuku", name: "Shinjuku, Tokyo, Japan", lng: 139.7097, lat: 35.7014, area: true, cc: "JP", cont: "Asia", reg: ["tokyo", "shinjuku", "kanto", "japan", "kissa", "jazz"], books: [
    { title: "Tokyo Jazz Joints", author: "Philip Arneill with James Catchpole", year: 2023, isbn: "9783969001202", cover: "9783969001202.jpg", page: "book-tokyo-jazz-joints.html",
      setting: "Photographs of Tokyo's jazz bars, including Narcissus and Samurai in Shinjuku-ku", note: "Weekly Reads, Dec 13. Kehrer Verlag, 2023, hardcover. The dashed ring marks the ward, not a bar's address.",
      srcUrl: "https://facesmag.com/culture-en/tokyo-jazz-joints-by-philip-arneill/",
      src: "FACES magazine on the book, photo captions \"Narcissus, Shinjuku-ku, Tokyo\" and \"Samurai, Shinjuku-ku, Tokyo\"" },
    { title: "Free Jazz in Japan: A Personal History", author: "Teruto Soejima, tr. Kato David Hopkins", isbn: "9784990863654", cover: "9784990863654.jpg", page: "book-free-jazz-in-japan.html",
      setting: "Pit Inn and the New Jazz Hall in Shinjuku, where in 1969 Soejima helped found Tokyo's first venue devoted to free jazz", note: "Weekly Reads, Dec 13. Public Bath Press. The New Jazz Hall opened in November 1969 in a room on Pit Inn's second floor. The dashed ring marks the neighborhood.",
      srcUrl: "https://www.soundohm.com/product/free-jazz-in-japan-book",
      src: "Soundohm book page (\"In 1969 Soejima helped found the New Jazz Hall in Tokyo, the city's first venue devoted to free jazz\"); Point of Departure, \"Omnidirectional Projection: Teruto Soejima and Japanese Free Jazz\" (the hall opened in November 1969 in a storage room on Pit Inn's second floor); Wikipedia, Pit Inn (\"a jazz club in Shinjuku, Tokyo\"); All About Jazz review (Pit Inn, Ginparis)" },
    { title: "World Film Locations: Tokyo", author: "Chris MaGee (ed.)", year: 2011, isbn: "9781841504834", cover: "9781841504834.jpg", page: "book-world-film-locations-tokyo.html",
      setting: "Fifty film scenes shot in Tokyo, with a spotlight essay on Shinjuku, \"Shinjuku: Dawn is Wet\"", note: "Weekly Reads, Dec 13. Intellect Books, 2011. The dashed ring marks the neighborhood the essay covers.",
      srcUrl: "https://www.intellectbooks.com/world-film-locations-tokyo",
      src: "Intellect Books book page (\"50 scenes from classic and contemporary films\"; contents list \"Shinjuku: Dawn is Wet\" by Stephen Sarrazin)" }
  ]}
  ,{ id: "tokyo-aoyama", name: "Aoyama, Tokyo, Japan", lng: 139.715, lat: 35.6653, area: true, cc: "JP", cont: "Asia", reg: ["tokyo", "aoyama", "minato", "kanto", "japan"], books: [
    { title: "South of the Border, West of the Sun", author: "Haruki Murakami, tr. Philip Gabriel", year: 2000, isbn: "9780679767398", cover: "9780679767398.jpg", page: "book-south-of-the-border-west-of-the-sun.html",
      setting: "Hajime's jazz bars, including Robin's Nest: \"an upscale jazz bar in the basement of a brand-new building in Aoyama\"", note: "Weekly Reads, Dec 13. Vintage International, paperback. The bars are fictional, so the dashed ring marks the neighborhood, not a bar.",
      srcUrl: "https://www.penguinrandomhouse.com/books/118724/",
      src: "Murakami, South of the Border, West of the Sun, tr. Philip Gabriel (Vintage), Hajime's jazz bar in Aoyama (quoted from the novel); Penguin Random House book page for the edition (Hajime, jazz bars)" }
    ,
    { title: "Hard-Boiled Wonderland and the End of the World", author: "Haruki Murakami, tr. Alfred Birnbaum", year: 1993, isbn: "9780679743460", cover: "9780679743460.jpg",
      setting: "Aoyama, Tokyo: the narrator escapes the underground maze of the INKlings and comes up at Aoyama-itchōme Station on the Ginza Line", note: "Vintage International, paperback. The novel names Aoyama and the Gaien district around it, so the dashed ring marks the neighborhood.",
      srcUrl: "https://murakamipilgrimage.com/hard-boiled-wonderland-end-world/",
      src: "The Murakami Pilgrimage, Hard-Boiled Wonderland guide (much of the underground action runs between Sendagaya and Aoyama-itchōme); Urazumi, In Search of Naoko's Well, ch. 3, quoting the novel (the Professor's route from near Meiji Shrine through the Gaien to the Ginza Line beneath Aoyama-dōri) and Murakami, Underground (he emerges at Aoyama-itchōme Station)" }
  ]}
  ,{ id: "tokyo-setagaya", name: "Setagaya, Tokyo, Japan", lng: 139.6532, lat: 35.6466, area: true, cc: "JP", cont: "Asia", reg: ["tokyo", "setagaya", "kanto", "japan", "kissa", "jazz"], books: [
    { title: "Tokyo Jazz Joints", author: "Philip Arneill with James Catchpole", year: 2023, isbn: "9783969001202", cover: "9783969001202.jpg", page: "book-tokyo-jazz-joints.html",
      setting: "Photographs of Miles, a jazz bar in Setagaya-ku, one of the bars in the book", note: "Weekly Reads, Dec 13. Kehrer Verlag, 2023, hardcover. The dashed ring marks the ward, not the bar's address.",
      srcUrl: "https://facesmag.com/culture-en/tokyo-jazz-joints-by-philip-arneill/",
      src: "FACES magazine on the book, photo caption \"Miles, Setagaya-ku, Tokyo\"" }
  ]}
  ,{ id: "tokyo-ota", name: "Ota, Tokyo, Japan", lng: 139.7161, lat: 35.5614, area: true, cc: "JP", cont: "Asia", reg: ["tokyo", "ota", "kanto", "japan", "kissa", "jazz"], books: [
    { title: "Tokyo Jazz Joints", author: "Philip Arneill with James Catchpole", year: 2023, isbn: "9783969001202", cover: "9783969001202.jpg", page: "book-tokyo-jazz-joints.html",
      setting: "Photographs of Pithecanthropus Erectus, a jazz bar in Ota-ku, one of the bars in the book", note: "Weekly Reads, Dec 13. Kehrer Verlag, 2023, hardcover. The dashed ring marks the ward, not the bar's address.",
      srcUrl: "https://facesmag.com/culture-en/tokyo-jazz-joints-by-philip-arneill/",
      src: "FACES magazine on the book, photo caption \"Pithecanthropus Erectus, Ota-ku, Tokyo\"" }
  ]}
  /* B&S: past Weekly Reads pinned Nov 24, 2026 (AE: "Every Weekly Read in the past should be on our Atlas"). Only books with a real, named setting from a citable source. */
  ,{ id: "guyenne-creation-lake", name: "The Guyenne, southwestern France", heading: "Creation Lake", sub: "The Guyenne, southwestern France", lng: 0.62, lat: 44.6, area: true, cc: "FR", cont: "Europe", reg: ["guyenne", "aquitaine", "southwestern france", "south-west france", "france"], books: [
    { title: "Creation Lake", author: "Rachel Kushner", isbn: "9781982116538", cover: "9781982116538.jpg", page: "book-creation-lake.html",
      setting: "Le Moulin, an anarchist farming commune in the Guyenne, a region of old farms and prehistoric caves in southwestern France", note: "Weekly Reads, January 2026. Kushner calls her Guyenne fictional, an old name for a part of southwestern France she knows well, so the dashed ring marks the region, not one town.",
      srcUrl: "https://www.newyorker.com/magazine/2024/10/14/creation-lake-rachel-kushner-book-review",
      src: "The New Yorker review (\"an anarchist commune called Le Moulin, in the southwestern region of Guyenne\"); NPR interview with Kushner (\"I call it the Guyenne ... a region of southwestern France\"), https://www.npr.org/2024/09/07/nx-s1-5061496/rachel-kushner-on-her-new-spy-novel-creation-lake" }
  ]}
  ,{ id: "greenwich-village", name: "Greenwich Village, New York", heading: "Women in the Shadows", sub: "Greenwich Village, New York", lng: -74.0030, lat: 40.7336, area: true, cc: "US", cont: "North America", reg: ["greenwich village", "the village", "manhattan", "new york", "new york city", "nyc"], books: [
    { title: "Women in the Shadows", author: "Ann Bannon", year: 1959, isbn: "9781573441490", cover: "Shadows.jpg", page: "book-women-in-the-shadows.html",
      setting: "Greenwich Village, late 1950s: Laura and Beebo's apartment, the gay bars and the raids", note: "Weekly Reads, February 2026. The third Beebo Brinker novel (1959), in the Cleis Press edition.",
      srcUrl: "https://www.annbannon.com/books-intro-womenshadows.html",
      src: "Ann Bannon's introduction to the Cleis Press edition (Greenwich Village, its bars and police raids); the novel's opening (\"in Greenwich Village that is a pretty good record\"), Project Gutenberg; Cleis Press / Simon & Schuster book page" }
  ]}
  ,{ id: "mexico-reservoir-bitches", name: "Mexico", heading: "Reservoir Bitches", sub: "Mexico", lng: -102.55, lat: 23.63, area: true, cc: "MX", cont: "North America", reg: ["mexico", "méxico"], books: [
    { title: "Reservoir Bitches", author: "Dahlia de la Cerda, tr. Julia Sanches and Heather Cleary", isbn: "9781558613119", cover: "BITCHES.png", page: "book-reservoir-bitches.html",
      setting: "Thirteen linked stories of women across contemporary Mexico", note: "Weekly Reads, July 2026. Longlisted for the 2025 International Booker Prize. The stories range across the country, so the dashed ring marks Mexico, not one city.",
      srcUrl: "https://thebookerprizes.com/the-booker-library/books/reservoir-bitches",
      src: "The Booker Prizes book page (author: \"My book is about women in Mexico who survive in violent contexts\"; \"fiction from Mexico\"); Feminist Press description (\"stories about Mexican women\")" }
  ]}
  ,{ id: "london-edinburgh-sleeper", name: "London, England (the overnight train to Edinburgh)", heading: "I Made You Up Inside My Head", sub: "London, England (the overnight train to Edinburgh)", lng: -0.1337, lat: 51.5282, area: true, cc: "GB", cont: "Europe", reg: ["london", "edinburgh", "sleeper train", "england", "scotland", "uk"], books: [
    { title: "I Made You Up Inside My Head", author: "Marta Pérez-Carbonell, tr. Rosalind Harvey", isbn: "9780593854105", cover: "IMG_2775.jpg", page: "book-i-made-you-up-inside-my-head.html",
      setting: "An overnight sleeper train from London to Edinburgh, with memories of Madrid, Mallorca, Socotra and New York", note: "Weekly Reads, July 2026. The pin sits at London, where the night train sets out; the publisher does not name the station.",
      srcUrl: "https://www.penguinrandomhouse.com/books/771163/i-made-you-up-inside-my-head-by-marta-perez-carbonell-translated-by-rosalind-harvey/",
      src: "Riverhead / Penguin Random House book page (\"On an overnight train from London to Edinburgh\"); Publishers Weekly review (\"the monthly commute to Edinburgh\")" }
  ]}
  ,{ id: "pacific-energy-fields", name: "The Pacific", lng: 155.0, lat: 25.0, area: true, cc: "", cont: "Pacific Ocean", reg: ["pacific", "pacific ocean", "pacific rim", "pacific plate"], books: [
    { title: "Energy Fields: Vibrations of the Pacific", author: "Lawrence English and Robert Takahashi Novak (eds.)", year: 2025, isbn: "9789083449807", cover: "weekly-energy-fields.jpg", page: "book-energy-fields.html",
      setting: "The Pacific, \"the most dynamic tectonic plate on the face of the planet,\" read through its volcanic, seismic, nuclear and other vibrations", note: "Set Margins' #39, published with the exhibition at Chapman University (Sept 15, 2024 – Jan 19, 2025). Weekly Reads, Nov 15. The pin marks the ocean as a whole, not one place.",
      srcUrl: "https://www.setmargins.press/books/energy-fields-vibrations-of-the-pacific/",
      src: "Set Margins' book page (\"As the most dynamic tectonic plate on the face of the planet, the Pacific has been a hotbed of activity caused by volcanic, seismic, nuclear, and other vibrant forces\")" }
  ]}
  /* B&S: Seoul to Tokyo Weekly Reads, Nov 15, 2026 (local draft for AE packet; not live).
     The rejected Nov 15 pins (Yeonhui-dong / The Seoul Letter Shop, Musashino / How Can My Manager Be So Stupid?, Tokyo Village Vanguard / The Bookshop Woman) have been removed.
     None of the approved books have a publisher-named neighborhood that matches those three stops without inventing a setting.
     Optional pins (AE decision, not added here): Park Hyatt Tokyo for Lost in Translation if the 8th is included; Toshima City for one episode in Fracture; a general Tokyo pin for Walking in Place 3, Mondo Tokyo, or Jazz Kissa only if AE accepts a city-level pin. Love at Least stays off the map. */

  /* B&S: Bookstore titles added to the Atlas, Nov 25, 2026.
     Setting pins first, then press-location pins (published: true).
     Press pins are labeled "Published in [city] by [press]" and never as a story setting. */

  ,{ id: "willingdon-manor-farm", name: "Manor Farm, near Willingdon, England", lng: 0.2501, lat: 50.8004, area: true, cc: "GB", cont: "Europe", reg: ["willingdon", "manor farm", "animal farm", "east sussex", "sussex", "england"], books: [
    { title: "Animal Farm (75th Anniversary Edition)", author: "George Orwell", year: 1945, isbn: "9780451526342", cover: "n-5.jpg",
      setting: "Manor Farm, near Willingdon, England, later renamed Animal Farm", note: "Signet 75th anniversary edition. Willingdon is the village named in the book; a real East Sussex village shares the name. The dashed ring marks that village, not a claimed inspiration site.",
      page: "bookstore.html",
      srcUrl: "https://en.wikipedia.org/wiki/Animal_Farm",
      src: "Wikipedia (Animal Farm), plot summary: \"The animal populace of Manor Farm near Willingdon, England\"" }
  ]}
  ,{ id: "rue-la-boetie", name: "21 rue La Boétie, Paris", lng: 2.3169, lat: 48.8740, area: false, cc: "FR", cont: "Europe", reg: ["rue la boétie", "la boetie", "paris", "8th arrondissement", "france"], books: [
    { title: "My Grandfather's Gallery", author: "Anne Sinclair, tr. Shaun Whiteside", year: 2014, isbn: "9781250074775", cover: "9781250074775.jpg",
      setting: "21 rue La Boétie, Paris, the gallery of Paul Rosenberg, dealer for Picasso, Matisse and Braque", note: "A family memoir of art and war. Picador paperback.",
      page: "book-my-grandfathers-gallery.html",
      srcUrl: "https://bookandshores.com/book-my-grandfathers-gallery.html",
      src: "book-my-grandfathers-gallery.html (Paul Rosenberg \"had been the Paris dealer for Picasso, Matisse and Braque, at 21 rue La Boétie\")" }
  ]}
  ,{ id: "silicon-valley-nerd-reich", name: "Silicon Valley, California", lng: -122.1545, lat: 37.4430, area: true, cc: "US", cont: "North America", reg: ["silicon valley", "san francisco", "bay area", "california", "palo alto"], books: [
    { title: "The Nerd Reich: Silicon Valley Fascism and the War on Democracy", author: "Gil Durán", year: 2026, isbn: "9781668221402", cover: "n-3.jpg",
      setting: "Silicon Valley, from San Francisco politics to the international stage", note: "Avid Reader Press / Simon & Schuster. The dashed ring marks Silicon Valley as a region, not one office.",
      page: "bookstore.html",
      srcUrl: "https://www.simonandschuster.com/books/The-Nerd-Reich/Gil-Duran/9781668221402",
      src: "Avid Reader Press / Simon & Schuster book page (\"from its early days in San Francisco politics\"; \"Silicon Valley's war on democracy\"; \"From San Francisco's weaponized elections\")" }
  ]}

  ,{ id: "ancient-greece", name: "Ancient Greece", heading: "Ancient Greece", sub: "University of Chicago Press", cardBy: "University of Chicago Press", pageName: "Ancient Greece", lng: 23.7257, lat: 37.9715, area: false, cc: "GR", cont: "Europe", reg: ["ancient greece", "greece", "athens", "hellas"],
    desc: "Turning Away by Benjamin A. Saltzman, pinned in Ancient Greece, where the gesture begins. University of Chicago Press. The book traces that gesture through later art, poetry and philosophy.",
    hero: "1 book pinned here, where the gesture begins. The book traces that gesture through later art, poetry and philosophy.", books: [
    { title: "Turning Away", author: "Benjamin A. Saltzman", isbn: "9780226847221", cover: "TURNING.jpg",
      setting: "Ancient Greece, where the gesture begins", note: "Turning Away: The Poetics of an Ancient Gesture. A study of the averted gaze in art, poetry and philosophy, from Timanthes and Plato to the present. Weekly Reads, July 2026.",
      page: "book-turning-away.html", cta: "Our page for the book →",
      srcUrl: "https://press.uchicago.edu/ucp/books/book/chicago/T/bo264591260.html",
      src: "book-turning-away.html; University of Chicago Press book page (Turning Away: The Poetics of an Ancient Gesture starts from Timanthes's Sacrifice of Iphigenia, Plato's Republic, and other scenes)" }
  ]}
  ,{ id: "cambridge-mit-press", name: "Cambridge, Massachusetts", heading: "Published in Cambridge", sub: "The MIT Press", cardBy: "The MIT Press", published: true, lng: -71.0853, lat: 42.3628, area: false, cc: "US", cont: "North America", reg: ["cambridge", "mit", "mit press", "kendall square", "massachusetts"],
    desc: "MIT Press titles from the bookstore, pinned at the press in Cambridge, Massachusetts, not as story settings. The press address is cited.", books: [
    { title: "Beautiful Particulars", author: "David Weinberger", isbn: "9780262054867", cover: "PARTICULARS.png",
      setting: "Published in Cambridge, Massachusetts, by The MIT Press", note: "A work of ideas from The MIT Press.",
      page: "bookstore.html",
      srcUrl: "https://mitpress.mit.edu/9780262054867/",
      src: "The MIT Press book page (9780262054867); MIT Press contact page, 255 Main Street, 9th Floor, Cambridge, MA 02142, https://mitpress.mit.edu/contact-us/" },
    { title: "Better Tech", author: "Francine Berman", isbn: "9780262054881", cover: "BETTERTECH.png",
      setting: "Published in Cambridge, Massachusetts, by The MIT Press", note: "A work of ideas from The MIT Press.",
      page: "bookstore.html",
      srcUrl: "https://mitpress.mit.edu/9780262054881/better-tech/",
      src: "The MIT Press book page (Better Tech); MIT Press contact page, 255 Main Street, 9th Floor, Cambridge, MA 02142, https://mitpress.mit.edu/contact-us/" },
    { title: "Design for Entropy: Active Inference and Technology", author: "Luca M. Possati", isbn: "9780262056267", cover: "DESIGN.png",
      setting: "Published in Cambridge, Massachusetts, by The MIT Press", note: "A work of ideas from The MIT Press.",
      page: "bookstore.html",
      src: "ISBN 9780262056267 is a The MIT Press title; MIT Press contact page, 255 Main Street, 9th Floor, Cambridge, MA 02142, https://mitpress.mit.edu/contact-us/" },
    { title: "Life's Chemical Secret", author: "Addy Pross", isbn: "9780262054836", cover: "CHEMICAL.png",
      setting: "Published in Cambridge, Massachusetts, by The MIT Press", note: "A work of ideas from The MIT Press.",
      page: "bookstore.html",
      srcUrl: "https://doi.org/10.7551/mitpress/16156.001.0001",
      src: "The MIT Press Direct book page (DOI 10.7551/mitpress/16156.001.0001); MIT Press contact page, 255 Main Street, 9th Floor, Cambridge, MA 02142, https://mitpress.mit.edu/contact-us/" },
    { title: "Nary a Horse Left Standing", author: "Lee Alan Dugatkin", isbn: "9780262054546", cover: "NARY.png",
      setting: "Published in Cambridge, Massachusetts, by The MIT Press", note: "A work of ideas from The MIT Press.",
      page: "bookstore.html",
      src: "ISBN 9780262054546 is a The MIT Press title; MIT Press contact page, 255 Main Street, 9th Floor, Cambridge, MA 02142, https://mitpress.mit.edu/contact-us/" },
    { title: "Strange Attractor", author: "Graham St John", isbn: "9780262049573", cover: "Terence.jpg",
      setting: "Published in Cambridge, Massachusetts, by The MIT Press", note: "Strange Attractor: The Hallucinatory Life of Terence McKenna, with a foreword by Erik Davis. A biography that does not center on one named place.",
      page: "bookstore.html",
      srcUrl: "https://mitpress.mit.edu/9780262049573/strange-attractor/",
      src: "The MIT Press book page (Strange Attractor: The Hallucinatory Life of Terence McKenna, Graham St John); MIT Press contact page, 255 Main Street, 9th Floor, Cambridge, MA 02142, https://mitpress.mit.edu/contact-us/" },
    { title: "The Aesthetics of Machine Vision: Critical Terms and Ideas", author: "Edited by Kathrin Maurer, Rikke Munck Petersen, Dominique Routhier, Kassandra Wellendorf, and Kristin Veel", isbn: "9780262054171", cover: "Vision.png",
      setting: "Published in Cambridge, Massachusetts, by The MIT Press", note: "A critical-terms volume from The MIT Press.",
      page: "bookstore.html",
      src: "ISBN 9780262054171 is a The MIT Press title; MIT Press contact page, 255 Main Street, 9th Floor, Cambridge, MA 02142, https://mitpress.mit.edu/contact-us/" },
    { title: "The Carbon Wave: A Story of Democracy, Parenthood, and the Race to Protect Our Planet", author: "Leah C. Stokes", isbn: "9780262054775", cover: "CARBON.png",
      setting: "Published in Cambridge, Massachusetts, by The MIT Press", note: "A work of ideas from The MIT Press. The publisher does not name one place as the book's center.",
      page: "bookstore.html",
      src: "ISBN 9780262054775 is a The MIT Press title; MIT Press contact page, 255 Main Street, 9th Floor, Cambridge, MA 02142, https://mitpress.mit.edu/contact-us/" },
    { title: "The Player and the Played", author: "Max Haiven", isbn: "9780262056045", cover: "PLAYER.png",
      setting: "Published in Cambridge, Massachusetts, by The MIT Press", note: "A work of ideas from The MIT Press.",
      page: "bookstore.html",
      srcUrl: "https://maxhaiven.com/player/",
      src: "ISBN 9780262056045 is a The MIT Press title; MIT Press contact page, 255 Main Street, 9th Floor, Cambridge, MA 02142, https://mitpress.mit.edu/contact-us/" }
  ]}
  ,{ id: "durham-duke-press", name: "Durham, North Carolina", heading: "Published in Durham", sub: "Duke University Press", cardBy: "Duke University Press", published: true, lng: -78.9099, lat: 36.0001, area: false, cc: "US", cont: "North America", reg: ["durham", "north carolina", "duke", "duke university press"],
    desc: "Duke University Press titles from the bookstore, pinned at the press in Durham, not as story settings. The press address is cited.", books: [
    { title: "Archives of the Anthropocene: Visual Grammars of Deep Time", author: "Yuriko Furuhata", isbn: "9781478038948", cover: "IMG_2856.jpg",
      setting: "Published in Durham, North Carolina, by Duke University Press", note: "A scholarly book on visual grammars of deep time.",
      page: "bookstore.html",
      src: "ISBN 9781478038948 is a Duke University Press title; Duke University Press contact page, 905 W. Main St. Ste 18-B, Durham, NC 27701, https://dukeupress.edu/contact" },
    { title: "Live Dead: The Grateful Dead, Live Recordings, and the Ideology of Liveness", author: "John Brackett", isbn: "9781478025481", cover: "LIVEDEAD.png",
      setting: "Published in Durham, North Carolina, by Duke University Press", note: "A scholarly study of Grateful Dead live recordings. The press does not name one place as the book's center.",
      page: "bookstore.html",
      src: "ISBN 9781478025481 is a Duke University Press title; Duke University Press contact page, 905 W. Main St. Ste 18-B, Durham, NC 27701, https://dukeupress.edu/contact" },
    { title: "Touch of Grey, or How the Grateful Dead Became Pop Stars", author: "John Brackett", isbn: "9781478038894", cover: "TOUCHGREY.png",
      setting: "Published in Durham, North Carolina, by Duke University Press", note: "A scholarly study of the Grateful Dead. The press does not name one place as the book's center.",
      page: "bookstore.html",
      src: "ISBN 9781478038894 is a Duke University Press title; Duke University Press contact page, 905 W. Main St. Ste 18-B, Durham, NC 27701, https://dukeupress.edu/contact" },
    { title: "Worlds Beyond Bios", author: "Sophie Chao, Christine J. Winter & David Schlosberg", isbn: "9781478038870", cover: "WORLDS.png",
      setting: "Published in Durham, North Carolina, by Duke University Press", note: "Environmental thinkers on worlds beyond the human.",
      page: "bookstore.html",
      src: "ISBN 9781478038870 is a Duke University Press title; Duke University Press contact page, 905 W. Main St. Ste 18-B, Durham, NC 27701, https://dukeupress.edu/contact" }
  ]}
  ,{ id: "new-york-columbia-press", name: "New York, New York", heading: "Published in New York", sub: "Columbia University Press", cardBy: "Columbia University Press", published: true, lng: -73.9828, lat: 40.7711, area: false, cc: "US", cont: "North America", reg: ["columbia university press", "lincoln square", "manhattan", "new york", "new york city", "nyc"],
    desc: "The Edges of Cinema by Erika Balsom, pinned at Columbia University Press in New York, not as a story setting. The press address is cited.", books: [
    { title: "The Edges of Cinema", author: "Erika Balsom", isbn: "9780231221337", cover: "EDGES.png",
      setting: "Published in New York by Columbia University Press", note: "A work of film criticism and ideas from Columbia University Press.",
      page: "bookstore.html",
      srcUrl: "https://cup.columbia.edu/contact/",
      src: "ISBN 9780231 is a Columbia University Press title; Columbia University Press contact page, 61 West 62 Street, New York, NY 10023, https://cup.columbia.edu/contact/" }
  ]}
  ,{ id: "minneapolis-coffee-house-press", name: "Minneapolis, Minnesota", heading: "Published in Minneapolis", sub: "Coffee House Press", cardBy: "Coffee House Press", published: true, lng: -93.2705, lat: 45.0000, area: false, cc: "US", cont: "North America", reg: ["minneapolis", "minnesota", "coffee house press"],
    desc: "Helen of Nowhere by Makenna Goodman, pinned at Coffee House Press in Minneapolis. The publisher places the story in the countryside and does not name a town.", books: [
    { title: "Helen of Nowhere", author: "Makenna Goodman", year: 2025, isbn: "9781566897358", cover: "HELEN.png",
      setting: "Published in Minneapolis by Coffee House Press", note: "Longlisted for the 2026 Booker Prize. Coffee House Press places the story in the countryside, at an idyllic house, and does not name a town, so the pin marks the press.",
      page: "book-helen-of-nowhere.html",
      srcUrl: "https://coffeehousepress.org/products/helen-of-nowhere",
      src: "Coffee House Press book page (\"In the middle of the countryside, a realtor is showing a disgraced professor around an idyllic house\"); Coffee House Press contact page, 79 Thirteenth Avenue NE, Suite 110, Minneapolis, MN 55413, https://coffeehousepress.org/pages/contact" }
  ]}
  ,{ id: "london-presses", name: "London, England", heading: "Published in London", sub: "Publishers in London", cardBy: "Publishers in London", published: true, lng: -0.1072, lat: 51.5114, area: true, cc: "GB", cont: "Europe", reg: ["london", "england", "uk", "octopus", "pushkin", "harpercollins", "montez"],
    desc: "Bookstore titles whose publishers are in London, pinned at the city of the press, not as story settings. Each book names its press, with the source cited.", books: [
    { title: "Cursed Thing", author: "Nashi, tr. Jim Rion", year: 2027, isbn: "9781846019180", cover: "9781846019180.jpg",
      setting: "Published in London by Octopus Publishing Group", note: "Octopus describes images of a young woman's face across the city and does not name the city, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-cursed-thing.html",
      srcUrl: "https://www.hachette.co.uk/titles/nashi/cursed-thing/9781846019180/",
      src: "Hachette UK / Octopus book listing (Cursed Thing, 9781846019180); book-cursed-thing.html (Octopus does not name the city); Octopus contact page, Carmelite House, 50 Victoria Embankment, London EC4Y 0DZ, https://www.octopusbooks.co.uk/imprint/octopus/page/contact-octopus/" },
    { title: "Please Form Pairs", author: "Chiren Kina, tr. Haydn Trowell", year: 2026, isbn: "9781846017537", cover: "9781846017537.jpg",
      setting: "Published in London by Octopus Publishing Group", note: "Octopus places the story at a school in Japan and does not name a city, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-please-form-pairs.html",
      src: "book-please-form-pairs.html (Octopus, August 2026; places the story at a school in Japan and does not name a city); Octopus contact page, Carmelite House, 50 Victoria Embankment, London EC4Y 0DZ, https://www.octopusbooks.co.uk/imprint/octopus/page/contact-octopus/" },
    { title: "Negative Space", author: "Kaori Fujino, tr. Kendall Heitzman", year: 2027, isbn: "9781805680413", cover: "9781805680413.jpg",
      setting: "Published in London by Pushkin Press", note: "Pushkin Press places the story in a university flat and does not name a city, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-negative-space.html",
      src: "book-negative-space.html (Pushkin Press, March 2027; places the story in a university flat and does not name a city); Pushkin Press contact page, Somerset House, Strand, London WC2R 1LA, https://pushkinpress.com/contact/" },
    { title: "The Flower Brings Death", author: "Chihiro Kurihara", year: 2027, isbn: "9780008863807", cover: "9780008863807.jpg",
      setting: "Published in London by HarperCollins", note: "HarperCollins UK edition (ISBN 978-0-00). In the Japanese Lit collection. The publisher page does not name a story setting, so the pin marks the press.",
      page: "book-the-flower-brings-death.html", buy: "https://www.harpercollins.com/products/the-flower-brings-death-chihiro-kurihara",
      srcUrl: "https://corporate.harpercollins.co.uk/people-and-culture/about-our-offices/",
      src: "book-the-flower-brings-death.html (HarperCollins, 23 September 2027, ISBN 9780008863807); HarperCollins UK offices page, The News Building, 1 London Bridge Street, London SE1 9GF, https://corporate.harpercollins.co.uk/people-and-culture/about-our-offices/" },
    { title: "The Whole Routine", author: "Edward Thomasson", year: 2026, cover: "WHOLE.png",
      setting: "Published in London by Montez Press", note: "A performance score from the Montez Press Scores imprint. The text is not tied to one named city, so the pin marks the press.",
      page: "bookstore.html", buy: "https://www.montezpress.com/catalogue/scores/the-whole-routine/",
      srcUrl: "https://www.montezpress.com/catalogue/scores/the-whole-routine/",
      src: "Montez Press book page (The Whole Routine, a musical performance about control and desire); Montez Press contact page, Unit 29, Penarth Centre, Penarth Street, SE15 1TR, London, https://www.montezpress.com/about/contact/" }
  ]}
  ,{ id: "new-york-presses", name: "New York, New York", heading: "Published in New York", sub: "Publishers in New York", cardBy: "Publishers in New York", published: true, lng: -73.9809, lat: 40.7589, area: true, cc: "US", cont: "North America", reg: ["new york", "new york city", "nyc", "manhattan", "publishers"],
    desc: "Bookstore titles whose publishers are in New York, pinned at the city of the press, not as story settings. Each book names its press, with the source cited.", books: [
    { title: "A Sudden Flicker of Light: A Revisionist History of Movies", author: "David Thomson", isbn: "9781668205730", cover: "IMG_2770.jpg",
      setting: "Published in New York by Simon & Schuster", note: "A history of movies. The book does not center on one named place, so the pin marks the press.",
      page: "bookstore.html",
      src: "ISBN 9781668 is a Simon & Schuster title; Simon & Schuster locations page, Corporate Headquarters, 1230 Avenue of the Americas, New York, NY 10020, https://www.simonandschuster.biz/p/locations" },
    { title: "Birds of America", author: "Chera Hammons", year: 2026, isbn: "9780593980033", cover: "Birds.png",
      setting: "Published in New York by Dial Press", note: "Poems steeped in the natural world. The publisher description does not name a setting, so the pin marks the press, not the author's home.",
      page: "bookstore.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/799081/birds-of-america-by-chera-hammons/",
      src: "Dial Press / Penguin Random House book page (\"poems steeped in the natural world\"; imprint Dial Press Trade Paperback); Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "Chain of Ideas", author: "Ibram X. Kendi", isbn: "9780593978023", cover: "Chain.png",
      setting: "Published in New York by Penguin Random House", note: "A book of ideas. The publisher listing does not name one place as the book's center, so the pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://penguinrandomhousehighereducation.com/book/?isbn=9780593978023",
      src: "Penguin Random House higher-education book page (9780593978023); Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "Covering Islam", author: "Edward W. Said", isbn: "9780679758907", cover: "COVERING.png",
      setting: "Published in New York by Vintage", note: "A work of criticism from Vintage, a Penguin Random House imprint.",
      page: "bookstore.html",
      src: "ISBN 9780679 is a Vintage / Penguin Random House title; Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "Daylight Come: Harry Belafonte and the World He Made", author: "Joshua Jelly-Schapiro", year: 2026, isbn: "9780593652701", cover: "IMG_2776.jpg",
      setting: "Published in New York by Penguin Press", note: "A biography that follows Belafonte from Harlem to Jamaica to the March on Washington, so it does not center on one place. The pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/716426/daylight-come-by-joshua-jelly-schapiro-curated-by-henry-louis-gates-jr/",
      src: "Penguin Press book page (\"following him from rags to riches and from Harlem to Jamaica to the March on Washington\"); Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "Future Shock", author: "Alvin Toffler", isbn: "9780553277371", cover: "FUTURESHOCK.png",
      setting: "Published in New York by Bantam", note: "A work of ideas from Bantam, a Penguin Random House imprint.",
      page: "bookstore.html",
      src: "ISBN 9780553 is a Bantam / Penguin Random House title; Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "Let the Poets Govern", author: "Camonghne Felix", isbn: "9780593242148", cover: "9780593242148.jpg",
      setting: "Published in New York by Penguin Random House", note: "A 2026 National Book Award finalist for Nonfiction. The book does not center on one named place, so the pin marks the press.",
      page: "book-let-the-poets-govern.html",
      src: "book-let-the-poets-govern.html; Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "Madame Composer: The Virtuosic Genius of Clara Schumann", author: "Sarah Fritz", year: 2026, isbn: "9798897101887", cover: "IMG_2782.jpg",
      setting: "Published in New York by Pegasus Books", note: "A biography of Clara Schumann that moves with her career and does not center on one named city, so the pin marks the press.",
      page: "bookstore.html",
      srcUrl: "http://www.pegasusbooks.com/about/contact",
      src: "Pegasus Books contact page, 148 West 37th Street, 13th Floor, New York, NY 10018, http://www.pegasusbooks.com/about/contact" },
    { title: "Mother Tongue", author: "Sara Nović", isbn: "9780593241530", cover: "9780593241530.jpg",
      setting: "Published in New York by Penguin Random House", note: "A 2026 National Book Award finalist for Nonfiction. The book does not center on one named place, so the pin marks the press.",
      page: "book-mother-tongue.html",
      src: "book-mother-tongue.html; Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "Music Sets You Free", author: "Ryuichi Sakamoto, tr. Sam Bett", year: 2026, isbn: "9780063416505", cover: "IMG_2781.jpg",
      setting: "Published in New York by HarperCollins", note: "A memoir of a career that does not center on one named city, so the pin marks the press. This edition is the HarperCollins US ISBN.",
      page: "bookstore.html",
      srcUrl: "https://www.harpercollins.com/pages/privacy-notice",
      src: "HarperCollins US ISBN 9780063416505; HarperCollins Publishers privacy notice, 195 Broadway, New York, NY 10007, https://www.harpercollins.com/pages/privacy-notice" },
    { title: "Platonic Love", author: "Mieko Kanai, tr. Polly Barton", year: 2027, isbn: "9780811239424", cover: "9780811239424.jpg",
      setting: "Published in New York by New Directions", note: "Short stories first published in Japan in the 1970s, with no single named place, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-platonic-love.html",
      srcUrl: "https://www.ndbooks.com/about/contact/",
      src: "book-platonic-love.html (New Directions, April 2027; short stories, no single place); New Directions contact page, 80 Eighth Avenue, New York, NY 10011, https://www.ndbooks.com/about/contact/" },
    { title: "Powershift", author: "Alvin Toffler", isbn: "9780553292152", cover: "POWERSHIFT.png",
      setting: "Published in New York by Bantam", note: "A work of ideas from Bantam, a Penguin Random House imprint.",
      page: "bookstore.html",
      srcUrl: "https://penguinrandomhousehighereducation.com/book/?isbn=9780553292152",
      src: "Penguin Random House higher-education book page (9780553292152); Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "Push the Wall: My Life, Writing, Drawing, and the Art of Storytelling", author: "Frank Miller", year: 2026, isbn: "9781668065297", cover: "IMG_2771.jpg",
      setting: "Published in New York by Simon & Schuster", note: "A memoir of a life and craft that does not center on one named place, so the pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://www.simonandschuster.biz/books/Push-the-Wall/Frank-Miller/9781668065297",
      src: "Simon & Schuster book page (Push the Wall); Simon & Schuster locations page, Corporate Headquarters, 1230 Avenue of the Americas, New York, NY 10020, https://www.simonandschuster.biz/p/locations" },
    { title: "Scream", author: "Tokuro Nukui", year: 2027, isbn: "9781668204740", cover: "9781668204740.jpg",
      setting: "Published in New York by Atria / Emily Bestler Books", note: "Atria/Emily Bestler Books places the story in contemporary Japan and does not name a city, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-scream.html",
      src: "book-scream.html (Atria/Emily Bestler Books, July 2027; contemporary Japan, no city named); Simon & Schuster locations page, Corporate Headquarters, 1230 Avenue of the Americas, New York, NY 10020, https://www.simonandschuster.biz/p/locations" },
    { title: "Sickness unto Love", author: "Yuki Shasendo, tr. Michael Blaskowsky", year: 2026, isbn: "9798855423679", cover: "9798855423679.jpg",
      setting: "Published in New York by Avocado House", note: "Avocado House, an imprint of Yen Press, follows deaths across Japan and does not name a city, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-sickness-unto-love.html",
      srcUrl: "https://yenpress.com/contacts",
      src: "book-sickness-unto-love.html (Avocado House, November 2026; follows deaths across Japan, no city named); Avocado House about page (\"an imprint of Yen Press\"), https://avocadohouse.com/about; Yen Press mailing address, 150 W 30th Street, 6th floor, New York, New York 10001, https://yenpress.com/contacts" },
    { title: "Sound Within Sound: Radical Composers of the Twentieth Century", author: "Kate Molleson", year: 2022, isbn: "9781419753565", cover: "9781419753565.jpg",
      setting: "Published in New York by Abrams Press", note: "Profiles of a dozen composers who worked far from the usual capitals, so the book does not center on one place. The pin marks the press.",
      page: "book-sound-within-sound.html",
      srcUrl: "https://www.abramsbooks.com/contact/",
      src: "book-sound-within-sound.html (Abrams Press hardcover, 2022); Abrams contact page, 195 Broadway, 9th Floor, New York, NY 10007, https://www.abramsbooks.com/contact/" },
    { title: "Spawning Season", author: "Joseph Osmundson", isbn: "9781639737833", cover: "9781639737833.jpg",
      setting: "Published in New York by Bloomsbury", note: "A 2026 National Book Award finalist for Nonfiction. The book does not center on one named place, so the pin marks the press.",
      page: "book-spawning-season.html",
      srcUrl: "https://www.bloomsbury.com/us/connect/about-us/offices/",
      src: "book-spawning-season.html; Bloomsbury offices page, Bloomsbury Publishing Inc., 1359 Broadway, 12th Floor, New York, NY 10018, https://www.bloomsbury.com/us/connect/about-us/offices/" },
    { title: "Strange Maps", author: "Uketsu, tr. Jim Rion", year: 2027, isbn: "9780063577268", cover: "9780063577268.jpg",
      setting: "Published in New York by HarperVia", note: "HarperVia names a deserted coastal village and a town and does not name either place, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-strange-maps.html",
      src: "book-strange-maps.html (HarperVia, April 2027; does not name the village or the town); HarperCollins Publishers privacy notice, 195 Broadway, New York, NY 10007, https://www.harpercollins.com/pages/privacy-notice" },
    { title: "Susan Sontag: The Collected Essays", author: "Edited by David Rieff", year: 2026, isbn: "9781598538595", cover: "9781598538595.jpg",
      setting: "Published in New York by Library of America", note: "A two-volume boxed set of Sontag's essays. An essay collection does not center on one place, so the pin marks the press.",
      page: "book-susan-sontag-collected-essays.html",
      srcUrl: "https://www.loa.org/contact-us/",
      src: "book-susan-sontag-collected-essays.html (Library of America, November 3, 2026); Library of America editorial office, 14 East 60th Street, New York, NY 10022-1006, https://www.loa.org/contact-us/" },
    { title: "The Best American Essays 2026", author: "Edited by M. Gessen", year: 2026, isbn: "9780063454446", cover: "n-1.jpg",
      setting: "Published in New York by HarperCollins", note: "An annual anthology with no single setting, so the pin marks the press.",
      page: "bookstore.html",
      src: "ISBN 9780063454446 is a HarperCollins title; HarperCollins Publishers privacy notice, 195 Broadway, New York, NY 10007, https://www.harpercollins.com/pages/privacy-notice" },
    { title: "The Friday Afternoon Club", author: "Griffin Dunne", year: 2024, isbn: "9780593652848", cover: "Friday.png",
      setting: "Published in New York by Penguin Press", note: "A family memoir the publisher places in Hollywood and Manhattan, so it does not center on one place. The pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/717278/the-friday-afternoon-club-by-griffin-dunne/",
      src: "Penguin Press / Penguin Books page (\"growing up among larger-than-life characters in Hollywood and Manhattan\"); Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "The Land and Its People", author: "David Sedaris", isbn: "9780316264839", cover: "Sedaris.jpg",
      setting: "Published in New York by Little, Brown and Company", note: "An essay collection that moves among many places, so it does not center on one. The pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://www.hachettebookgroup.com/about/",
      src: "ISBN 9780316 is a Little, Brown title; Hachette Book Group about page (Little, Brown and Company is one of HBG's publishing groups; \"HBG is headquartered in New York City\"), https://www.hachettebookgroup.com/about/" },
    { title: "The Mountain", author: "Nanami Kamon, tr. Kalau Almony", year: 2027, isbn: "9781668246870", cover: "9781668246870.jpg",
      setting: "Published in New York by Saga Press", note: "Saga Press places the story at an abandoned lumber mill deep in the mountains in Japan and does not name the mountain, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-the-mountain.html",
      src: "book-the-mountain.html (Saga Press, January 2027; does not name the mountain); Simon & Schuster locations page, Corporate Headquarters, 1230 Avenue of the Americas, New York, NY 10020, https://www.simonandschuster.biz/p/locations" },
    { title: "The Museum of Silence", author: "Yoko Ogawa, tr. Stephen Snyder", year: 2027, isbn: "9780593702062", cover: "9780593702062.jpg",
      setting: "Published in New York by Pantheon", note: "Pantheon places the story in a small, nondescript town and does not name the town, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-the-museum-of-silence.html",
      src: "book-the-museum-of-silence.html (Pantheon, 8 June 2027; a small, nondescript town, unnamed); Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "The Near and Distant World", author: "Bianca Stone", isbn: "9781963108651", cover: "THENEAR.png",
      setting: "Published in New York by Penguin Random House", note: "A poetry collection. The publisher listing does not name one place as the book's center, so the pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://www.penguinrandomhouse.com/books/816553/the-near-and-distant-world-by-bianca-stone/",
      src: "Penguin Random House book page (The Near and Distant World); Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "The Simpsons Treehouse of Horror Omnibus 3-Volume Box Set", author: "uncredited", isbn: "9781419793967", cover: "SimpsonsTreehouse.png",
      setting: "Published in New York by Abrams", note: "A box set. Springfield is a fictional town the series never locates, so the pin marks the press. No author is listed on the bookstore card.",
      page: "bookstore.html",
      srcUrl: "https://www.abramsbooks.com/contact/",
      src: "ISBN 9781419793967 is an Abrams title; Abrams contact page, 195 Broadway, 9th Floor, New York, NY 10007, https://www.abramsbooks.com/contact/" },
    { title: "The Space Behind the Face: Life Stories", author: "Robert Wilson with Keith McDermott", year: 2026, isbn: "9798217061273", cover: "9798217061273.jpg",
      setting: "Published in New York by Penguin Press", note: "A memoir that moves from small-town Texas to New York's downtown scene to stages around the world, so it does not center on one place. The pin marks the press.",
      page: "book-space-behind-the-face.html",
      src: "book-space-behind-the-face.html (\"from small-town Texas to New York's downtown scene to the world's stages\"); Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" },
    { title: "The Third Wave", author: "Alvin Toffler", isbn: "9780553246988", cover: "THIRDWAV.png",
      setting: "Published in New York by Bantam", note: "A work of ideas from Bantam, a Penguin Random House imprint.",
      page: "bookstore.html",
      srcUrl: "https://penguinrandomhousehighereducation.com/book/?isbn=9780553246988",
      src: "Penguin Random House higher-education book page (9780553246988); Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" }
  ]}
  ,{ id: "brooklyn-presses", name: "Brooklyn, New York", heading: "Published in Brooklyn", sub: "Publishers in Brooklyn", cardBy: "Publishers in Brooklyn", published: true, lng: -73.9521, lat: 40.6984, area: true, cc: "US", cont: "North America", reg: ["brooklyn", "kings county", "new york", "new york city", "nyc", "nightboat", "catapult"],
    desc: "Bookstore titles whose publishers are in Brooklyn, pinned at the borough of the press, not as story settings. Each book names its press, with the source cited.", books: [
    { title: "Cloud Six", author: "Amy Fusselman", year: 2026, isbn: "9781646223480", cover: "CLOUDSIX.png",
      setting: "Published in Brooklyn by Catapult", note: "A novel whose action takes place in Cloud Six, a fictional tier of heaven, so the pin marks the press, not a place on the map.",
      page: "bookstore.html",
      srcUrl: "https://books.catapult.co/books/cloud-six/",
      src: "Catapult book page (\"married couple Mam and Bunko have found themselves in Cloud Six. It's the newest, and lowest, tier of heaven\"); Counterpoint / Catapult contact page, 20 Jay Street #704, Brooklyn, NY 11201 (general inquiries: contact@catapult.co), https://www.counterpointpress.com/contact/" },
    { title: "Unsex Me Here", author: "Aurora Mattia", year: 2025, isbn: "9781643622705", cover: "UNISEX.png",
      setting: "Published in Brooklyn by Nightboat Books", note: "Stories that move from a West Texas town to a stalactite cavern and hotel rooms, with no single named center, so the pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://nightboat.org/book/unsex-me-here/",
      src: "Nightboat Books book page (\"From a West Texas town with a supernatural past to a stalactite cavern in the birthplace of Aphrodite, from hotel rooms to gardens\"); Nightboat contact page, 130 Palmetto Street, Studio 205, Brooklyn, NY 11221, https://nightboat.org/about/" }
  ]}
  ,{ id: "san-francisco-two-lines-press", name: "San Francisco, California", heading: "Published in San Francisco", sub: "Two Lines Press", cardBy: "Two Lines Press", published: true, lng: -122.4016, lat: 37.7895, area: false, cc: "US", cont: "North America", reg: ["san francisco", "california", "two lines press", "center for the art of translation"],
    desc: "Blood Is Dripping onto the Courtyard by Elvira Navarro, pinned at Two Lines Press in San Francisco. The stories move among many places, so the pin marks the press.", books: [
    { title: "Blood Is Dripping onto the Courtyard", author: "Elvira Navarro, tr. Christina MacSweeney", year: 2026, isbn: "9781966192077", cover: "BLOOD.png",
      setting: "Published in San Francisco by Two Lines Press", note: "Stories the publisher places in towns in the middle of nowhere, abandoned buildings, and, in one piece, the Parisian suburbs, so the collection does not center on one place. The pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://www.twolinespress.com/shop/books/blood-is-dripping-onto-the-courtyard",
      src: "Two Lines Press book page (\"towns in the middle of nowhere, abandoned buildings,\" and \"the cruel neglect of the Parisian suburbs\"); Center for the Art of Translation contact page (Two Lines Press is its book publishing program), 582 Market Street, Suite 700, San Francisco, CA 94104, https://www.catranslation.org/about/contact-us/" }
  ]}
  ,{ id: "helsinki-we-jazz", name: "Helsinki, Finland", heading: "Published in Helsinki", sub: "We Jazz", cardBy: "We Jazz", published: true, lng: 24.9575, lat: 60.1887, area: false, cc: "FI", cont: "Europe", reg: ["helsinki", "finland", "we jazz"],
    desc: "We Jazz Issue 19: Milestones, pinned at We Jazz in Helsinki, not as a story setting. The press address is cited.", books: [
    { title: "We Jazz Issue 19: Milestones", author: "We Jazz", cover: "WE JAZZ.png",
      setting: "Published in Helsinki by We Jazz", note: "A magazine issue; Milestones is the issue theme. The pin marks the press.",
      page: "bookstore.html", buy: "https://publicknowledgebooks.com/products/we-jazz-issue-19-milestones-1",
      srcUrl: "https://wejazz.fi/info/",
      src: "We Jazz info page (\"an independent music culture company based in Helsinki, Finland\"; We Jazz Oy, Vaasankatu 15, 00500 Helsinki, FI), https://wejazz.fi/info/" }
  ]}
  ,{ id: "los-angeles-srf", name: "Los Angeles, California", heading: "Published in Los Angeles", sub: "Self-Realization Fellowship", cardBy: "Self-Realization Fellowship", published: true, lng: -118.2157, lat: 34.1017, area: false, cc: "US", cont: "North America", reg: ["los angeles", "mount washington", "california", "self-realization fellowship", "srf"],
    desc: "Autobiography of a Yogi, pinned at Self-Realization Fellowship International Headquarters in Los Angeles. The memoir spans India and California, so the pin marks the press.", books: [
    { title: "Autobiography of a Yogi", author: "Paramahansa Yogananda", isbn: "9780876120835", cover: "9780876120835.jpg",
      setting: "Published in Los Angeles by Self-Realization Fellowship", note: "A memoir that moves between India and California, so it does not center on one place. The pin marks the press that publishes this edition.",
      page: "bookstore.html",
      srcUrl: "https://yogananda.org/contact-us",
      src: "Self-Realization Fellowship contact page (\"Where is the SRF International Headquarters located? 3880 San Rafael Avenue, Los Angeles, California 90065-3219 U.S.A.\"), https://yogananda.org/contact-us; SRF is the publisher of this edition (ISBN 9780876120835)" }
  ]}
  ,{ id: "los-angeles-rare-bird", name: "Los Angeles, California", heading: "Published in Los Angeles", sub: "Rare Bird Books", cardBy: "Rare Bird Books", published: true, lng: -118.2437, lat: 34.0522, area: true, cc: "US", cont: "North America", reg: ["los angeles", "california", "rare bird"],
    desc: "Cocaine + Surfing by Chas Smith, pinned at Rare Bird Books in Los Angeles, not as a story setting.", books: [
    { title: "Cocaine + Surfing", author: "Chas Smith", year: 2018, isbn: "9781945572814", cover: "Cocaine.png",
      setting: "Published in Los Angeles by Rare Bird Books", note: "A history of surfing's entanglement with cocaine. The book does not center on one named place, so the pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://rarebirdlit.com/about-rare-bird/",
      src: "Rare Bird official About page (\"humming beneath the cultural broadband of Los Angeles\"; \"operates from a shadowy locus between Northeast LA\"), https://rarebirdlit.com/about-rare-bird/" }
  ]}
  ,{ id: "marina-del-rey-tokyopop", name: "Marina del Rey, California", heading: "Published in Marina del Rey", sub: "TOKYOPOP", cardBy: "TOKYOPOP", published: true, lng: -118.4486, lat: 33.9777, area: true, cc: "US", cont: "North America", reg: ["marina del rey", "los angeles", "california", "tokyopop"],
    desc: "Six: Paths of Horror by Nashi, pinned at TOKYOPOP in Marina del Rey. The stories have no single named place, so the pin marks the press.", books: [
    { title: "Six: Paths of Horror", author: "Nashi", year: 2026, isbn: "9781427888341", cover: "9781427888341.jpg",
      setting: "Published in Marina del Rey, California, by TOKYOPOP", note: "Six stories with no single named place, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-six-paths-of-horror.html",
      srcUrl: "https://tokyopop.com/pages/contact-us",
      src: "book-six-paths-of-horror.html (TOKYOPOP, November 2026; short stories, no single place); TOKYOPOP contact page, TOKYOPOP US: 4136 Del Rey Ave, Suite 502, Marina del Rey, CA 90292, https://tokyopop.com/pages/contact-us" }
  ]}
  ,{ id: "madrid-alfaguara", name: "Madrid, Spain", heading: "Published in Madrid", sub: "Alfaguara", cardBy: "Alfaguara", published: true, lng: -3.6998, lat: 40.4312, area: false, cc: "ES", cont: "Europe", reg: ["madrid", "spain", "alfaguara"],
    desc: "Desde que te vi morir by Javier Marías, pinned at Alfaguara in Madrid. The book is essays, poems and other pieces, not a story with one setting, so the pin marks the press.", books: [
    { title: "Desde que te vi morir", author: "Javier Marías", year: 2025, isbn: "9788420477695", cover: "Javier.png",
      setting: "Published in Madrid by Alfaguara", note: "An Alfaguara edition of essays, poems and other pieces, with no single story setting, so the pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://www.penguinrandomhousegrupoeditorial.com/oficinas-y-contactos/oficina/espana/",
      src: "Penguin Libros / Alfaguara listing (9788420477695); Penguin Random House Grupo Editorial, Spain offices (Madrid: Luchana, 23, 1a Planta, 28010 Madrid), https://www.penguinrandomhousegrupoeditorial.com/oficinas-y-contactos/oficina/espana/" }
  ]}
  ,{ id: "boulder-shambhala", name: "Boulder, Colorado", heading: "Published in Boulder", sub: "Shambhala Publications", cardBy: "Shambhala Publications", published: true, lng: -105.2795, lat: 40.0197, area: false, cc: "US", cont: "North America", reg: ["boulder", "colorado", "shambhala"],
    desc: "Psychedelic Therapy, pinned at Shambhala Publications in Boulder, not as a story setting. The press address is cited.", books: [
    { title: "Psychedelic Therapy", author: "Will Van Derveer & Keith Kurlander", isbn: "9781645476047", cover: "Psychedelic.png",
      setting: "Published in Boulder, Colorado, by Shambhala Publications", note: "A book of ideas and practice from Shambhala. It does not center on one story setting, so the pin marks the press.",
      page: "bookstore.html",
      srcUrl: "https://www.shambhala.com/pages/contact",
      src: "Shambhala Publications book listing (Psychedelic Therapy, 9781645476047); Shambhala contact page, 2129 13th Street, Boulder, CO 80302, https://www.shambhala.com/pages/contact" }
  ]}

  ,{ id: "cheltenham", name: "Cheltenham, England", lng: -2.067, lat: 51.900, area: false, cc: "GB", cont: "Europe", reg: ["cheltenham", "gloucestershire", "cotswolds", "england"], books: [
    { title: "Homework: A Memoir", author: "Geoff Dyer", year: 2026, isbn: "9781250437846", cover: "atlas/cover-homework.jpg",
      setting: "Cheltenham, England, from childhood in the late 1950s to Oxford", note: "A memoir of a postwar childhood in Cheltenham. Canongate paperback, May 2026; this listing is the Picador US paperback, June 2026.",
      page: "bookstore.html",
      srcUrl: "https://www.theguardian.com/books/2025/may/27/homework-by-geoff-dyer-review-coming-of-age-in-70s-england",
      src: "Blake Morrison, The Guardian, May 27, 2025 (\"growing up, as he was, in Cheltenham\"), https://www.theguardian.com/books/2025/may/27/homework-by-geoff-dyer-review-coming-of-age-in-70s-england; Canongate book page (Cheltenham Grammar School; \"This Gloucestershire lad\"), https://canongate.co.uk/books/5228-homework-a-memoir/" }
  ]}

  ,{ id: "new-england", name: "New England, USA", lng: -72.05, lat: 41.75, area: true, cc: "US", cont: "North America", reg: ["new england", "connecticut", "rhode island", "southern new england", "hartford", "providence"], books: [
    { title: "The Yellow Wallpaper and Other Stories of Liberation", author: "Charlotte Perkins Gilman, selected and introduced by Ulrich Baer", year: 2021, isbn: "9781954525832", cover: "9781954525832.jpg", page: "bookstore.html",
      setting: "New England: a rented colonial mansion, a hereditary estate, with the yellow-papered nursery at the top of the house",
      note: "The story names no town, so the dashed ring marks the region, not one house. With it are nine more stories of liberation by Djuna Barnes, Kate Chopin, Sui Sin Far, Zora Neale Hurston, Nella Larsen, Gertrude Stein, Elizabeth Stoddard, Frances Ellen Watkins Harper and Edith Wharton. Warbler Press, paperback, 2021.",
      srcUrl: "https://www.encyclopedia.com/arts/encyclopedias-almanacs-transcripts-and-maps/yellow-wallpaper",
      src: "Encyclopedia.com (Gale), \u201cThe Yellow Wallpaper\u201d: the story takes place in New England in the 1880s; the story itself, Project Gutenberg (\"A colonial mansion, a hereditary estate\" ... \"So we took the nursery, at the top of the house\"), https://www.gutenberg.org/ebooks/1952; Warbler Press book page for this edition, https://warblerpress.com/the-yellow-wallpaper/" }
  ]}

  /* ---- Exiled Authors: No Return Address route (see window.bsRoutes below) ----
     Each pin marks the place where the writer lived in exile, not a story setting. */
  ,{ id: "exile-01-mexico-city", name: "Mexico City, Mexico", heading: "Exiled in Mexico City", sub: "Juan Gelman, Unthinkable Tenderness: Selected Poems", pageName: "Exiled in Mexico City: Juan Gelman", lng: -99.1481, lat: 19.4245, area: false, cc: "MX", cont: "North America", reg: ["mexico city", "mexico", "exile", "exiled authors"],
    desc: "Unthinkable Tenderness: Selected Poems by Juan Gelman, stop 1 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Mexico City, Mexico, where Juan Gelman lived in exile.",
    hero: "Stop 1 of 47 on the Exiled Authors: No Return Address route. The pin marks Mexico City, Mexico, where Juan Gelman lived in exile.", books: [
    { title: "Unthinkable Tenderness: Selected Poems", author: "Juan Gelman", isbn: "9780520205871", cover: "atlas/cover-unthinkable-tenderness-selected-poems.jpg",
      setting: "Mexico City, Mexico, where Juan Gelman lived in exile", note: "Jewish-Argentine poet; left Buenos Aires in 1975, settled and died in Mexico City's Condesa.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 1): Jewish-Argentine poet; left Buenos Aires in 1975, settled and died in Mexico City's Condesa." }
  ]}
  ,{ id: "exile-02-london", name: "London, England", heading: "Exiled in London", sub: "Salman Rushdie, Joseph Anton", pageName: "Exiled in London: Salman Rushdie", lng: -0.1609, lat: 51.4898, area: false, cc: "GB", cont: "Europe", reg: ["london", "england", "exile", "exiled authors"],
    desc: "Joseph Anton by Salman Rushdie, stop 2 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in London, England, where Salman Rushdie lived in exile.",
    hero: "Stop 2 of 47 on the Exiled Authors: No Return Address route. The pin marks London, England, where Salman Rushdie lived in exile.", books: [
    { title: "Joseph Anton", author: "Salman Rushdie", isbn: "9780812982602", cover: "atlas/cover-joseph-anton.jpg",
      setting: "London, England, where Salman Rushdie lived in exile", note: "Memoir of his years in hiding in Britain after the 1989 fatwa.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 2): Memoir of his years in hiding in Britain after the 1989 fatwa." }
  ]}
  ,{ id: "exile-03-moscow", name: "Moscow, Russia", heading: "Exiled in Moscow", sub: "Edward Snowden, Permanent Record", pageName: "Exiled in Moscow: Edward Snowden", lng: 37.6173, lat: 55.7558, area: false, cc: "RU", cont: "Europe", reg: ["moscow", "russia", "exile", "exiled authors"],
    desc: "Permanent Record by Edward Snowden, stop 3 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Moscow, Russia, where Edward Snowden lived in exile.",
    hero: "Stop 3 of 47 on the Exiled Authors: No Return Address route. The pin marks Moscow, Russia, where Edward Snowden lived in exile.", books: [
    { title: "Permanent Record", author: "Edward Snowden", isbn: "9781250756541", cover: "atlas/cover-permanent-record.jpg",
      setting: "Moscow, Russia, where Edward Snowden lived in exile", note: "Stranded in Moscow in 2013, living there in exile since.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 3): Stranded in Moscow in 2013, living there in exile since." }
  ]}
  ,{ id: "exile-04-petropolis", name: "Petrópolis, Brazil", heading: "Exiled in Petrópolis", sub: "Stefan Zweig, The World of Yesterday", pageName: "Exiled in Petrópolis: Stefan Zweig", lng: -43.1786, lat: -22.505, area: false, cc: "BR", cont: "South America", reg: ["petrópolis", "brazil", "exile", "exiled authors"],
    desc: "The World of Yesterday by Stefan Zweig, stop 4 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Petrópolis, Brazil, where Stefan Zweig lived in exile.",
    hero: "Stop 4 of 47 on the Exiled Authors: No Return Address route. The pin marks Petrópolis, Brazil, where Stefan Zweig lived in exile.", books: [
    { title: "The World of Yesterday", author: "Stefan Zweig", isbn: "9780803226616", cover: "atlas/cover-the-world-of-yesterday.jpg",
      setting: "Petrópolis, Brazil, where Stefan Zweig lived in exile", note: "Viennese Jewish writer who finished this memoir of lost Europe in Brazilian exile.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 4): Viennese Jewish writer who finished this memoir of lost Europe in Brazilian exile." }
  ]}
  ,{ id: "exile-05-paris", name: "Paris, France", heading: "Exiled in Paris", sub: "Joseph Roth, The Hotel Years", pageName: "Exiled in Paris: Joseph Roth", lng: 2.368, lat: 48.869, area: false, cc: "FR", cont: "Europe", reg: ["paris", "france", "exile", "exiled authors"],
    desc: "The Hotel Years by Joseph Roth, stop 5 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Paris, France, where Joseph Roth lived in exile.",
    hero: "Stop 5 of 47 on the Exiled Authors: No Return Address route. The pin marks Paris, France, where Joseph Roth lived in exile.", books: [
    { title: "The Hotel Years", author: "Joseph Roth", isbn: "9780811224871", cover: "atlas/cover-the-hotel-years.jpg",
      setting: "Paris, France, where Joseph Roth lived in exile", note: "Galician Jewish writer who fled the Nazis and lived out of Paris hotels.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 5): Galician Jewish writer who fled the Nazis and lived out of Paris hotels." }
  ]}
  ,{ id: "exile-06-new-york", name: "New York, USA", heading: "Exiled in New York", sub: "Isaac Bashevis Singer, Enemies, A Love Story", pageName: "Exiled in New York: Isaac Bashevis Singer", lng: -73.9711, lat: 40.7789, area: false, cc: "US", cont: "North America", reg: ["new york", "usa", "exile", "exiled authors"],
    desc: "Enemies, A Love Story by Isaac Bashevis Singer, stop 6 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in New York, USA, where Isaac Bashevis Singer lived in exile.",
    hero: "Stop 6 of 47 on the Exiled Authors: No Return Address route. The pin marks New York, USA, where Isaac Bashevis Singer lived in exile.", books: [
    { title: "Enemies, A Love Story", author: "Isaac Bashevis Singer", isbn: "9780374515225", cover: "atlas/cover-enemies-a-love-story.jpg",
      setting: "New York, USA, where Isaac Bashevis Singer lived in exile", note: "Left Warsaw in 1935; Holocaust survivors rebuilding in New York.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 6): Left Warsaw in 1935; Holocaust survivors rebuilding in New York." }
  ]}
  ,{ id: "exile-07-paris", name: "Paris, France", heading: "Exiled in Paris", sub: "Paul Celan, Selected Poems and Prose of Paul Celan", pageName: "Exiled in Paris: Paul Celan", lng: 2.3438, lat: 48.8718, area: false, cc: "FR", cont: "Europe", reg: ["paris", "france", "exile", "exiled authors"],
    desc: "Selected Poems and Prose of Paul Celan by Paul Celan, stop 7 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Paris, France, where Paul Celan lived in exile.",
    hero: "Stop 7 of 47 on the Exiled Authors: No Return Address route. The pin marks Paris, France, where Paul Celan lived in exile.", books: [
    { title: "Selected Poems and Prose of Paul Celan", author: "Paul Celan", isbn: "9780393322248", cover: "atlas/cover-selected-poems-and-prose-of-paul-celan.jpg",
      setting: "Paris, France, where Paul Celan lived in exile", note: "Jewish poet from Czernowitz who settled in Paris in 1948.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 7): Jewish poet from Czernowitz who settled in Paris in 1948." }
  ]}
  ,{ id: "exile-08-portbou", name: "Portbou, Spain", heading: "Exiled in Portbou", sub: "Walter Benjamin, Berlin Childhood around 1900", pageName: "Exiled in Portbou: Walter Benjamin", lng: 3.1631, lat: 42.4267, area: false, cc: "ES", cont: "Europe", reg: ["portbou", "spain", "exile", "exiled authors"],
    desc: "Berlin Childhood around 1900 by Walter Benjamin, stop 8 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Portbou, Spain, where Walter Benjamin lived in exile.",
    hero: "Stop 8 of 47 on the Exiled Authors: No Return Address route. The pin marks Portbou, Spain, where Walter Benjamin lived in exile.", books: [
    { title: "Berlin Childhood around 1900", author: "Walter Benjamin", isbn: "9780674022225", cover: "atlas/cover-berlin-childhood-around-1900.jpg",
      setting: "Portbou, Spain, where Walter Benjamin lived in exile", note: "German Jewish critic who fled Paris and died at Portbou in 1940.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 8): German Jewish critic who fled Paris and died at Portbou in 1940." }
  ]}
  ,{ id: "exile-09-paris", name: "Paris, France", heading: "Exiled in Paris", sub: "Milan Kundera, The Book of Laughter and Forgetting", pageName: "Exiled in Paris: Milan Kundera", lng: 2.3279, lat: 48.8594, area: false, cc: "FR", cont: "Europe", reg: ["paris", "france", "exile", "exiled authors"],
    desc: "The Book of Laughter and Forgetting by Milan Kundera, stop 9 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Paris, France, where Milan Kundera lived in exile.",
    hero: "Stop 9 of 47 on the Exiled Authors: No Return Address route. The pin marks Paris, France, where Milan Kundera lived in exile.", books: [
    { title: "The Book of Laughter and Forgetting", author: "Milan Kundera", isbn: "9780060932145", cover: "atlas/cover-the-book-of-laughter-and-forgetting.jpg",
      setting: "Paris, France, where Milan Kundera lived in exile", note: "Left Prague in 1975 and wrote from France.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 9): Left Prague in 1975 and wrote from France." }
  ]}
  ,{ id: "exile-10-berkeley", name: "Berkeley, California", heading: "Exiled in Berkeley", sub: "Czesław Miłosz, The Captive Mind", pageName: "Exiled in Berkeley: Czesław Miłosz", lng: -122.2727, lat: 37.8715, area: false, cc: "US", cont: "North America", reg: ["berkeley", "california", "exile", "exiled authors", "california"],
    desc: "The Captive Mind by Czesław Miłosz, stop 10 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Berkeley, California, where Czesław Miłosz lived in exile.",
    hero: "Stop 10 of 47 on the Exiled Authors: No Return Address route. The pin marks Berkeley, California, where Czesław Miłosz lived in exile.", books: [
    { title: "The Captive Mind", author: "Czesław Miłosz", isbn: "9780679728566", cover: "atlas/cover-the-captive-mind.jpg",
      setting: "Berkeley, California, where Czesław Miłosz lived in exile", note: "Broke with Warsaw's regime in 1951 and later taught for decades at Berkeley.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 10): Broke with Warsaw's regime in 1951 and later taught for decades at Berkeley." }
  ]}
  ,{ id: "exile-11-santa-monica", name: "Santa Monica, California", heading: "Exiled in Santa Monica", sub: "Bertolt Brecht, Poems 1913–1956", pageName: "Exiled in Santa Monica: Bertolt Brecht", lng: -118.4912, lat: 34.0195, area: false, cc: "US", cont: "North America", reg: ["santa monica", "california", "exile", "exiled authors", "california"],
    desc: "Poems 1913–1956 by Bertolt Brecht, stop 11 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Santa Monica, California, where Bertolt Brecht lived in exile.",
    hero: "Stop 11 of 47 on the Exiled Authors: No Return Address route. The pin marks Santa Monica, California, where Bertolt Brecht lived in exile.", books: [
    { title: "Poems 1913–1956", author: "Bertolt Brecht", isbn: "9780878300723", cover: "atlas/cover-poems-19131956.jpg",
      setting: "Santa Monica, California, where Bertolt Brecht lived in exile", note: "Fled Nazi Germany and spent the war years in Santa Monica.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 11): Fled Nazi Germany and spent the war years in Santa Monica." }
  ]}
  ,{ id: "exile-12-berlin", name: "Berlin, Germany", heading: "Exiled in Berlin", sub: "Vladimir Nabokov, Speak, Memory", pageName: "Exiled in Berlin: Vladimir Nabokov", lng: 13.3832, lat: 52.5107, area: false, cc: "DE", cont: "Europe", reg: ["berlin", "germany", "exile", "exiled authors"],
    desc: "Speak, Memory by Vladimir Nabokov, stop 12 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Berlin, Germany, where Vladimir Nabokov lived in exile.",
    hero: "Stop 12 of 47 on the Exiled Authors: No Return Address route. The pin marks Berlin, Germany, where Vladimir Nabokov lived in exile.", books: [
    { title: "Speak, Memory", author: "Vladimir Nabokov", isbn: "9780679723394", cover: "atlas/cover-speak-memory.jpg",
      setting: "Berlin, Germany, where Vladimir Nabokov lived in exile", note: "Fled Russia and lived as an émigré writer in Berlin from 1922 to 1937.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 12): Fled Russia and lived as an émigré writer in Berlin from 1922 to 1937." }
  ]}
  ,{ id: "exile-13-new-york", name: "New York, USA", heading: "Exiled in New York", sub: "Joseph Brodsky, Less Than One", pageName: "Exiled in New York: Joseph Brodsky", lng: -74.0194, lat: 40.7684, area: false, cc: "US", cont: "North America", reg: ["new york", "usa", "exile", "exiled authors"],
    desc: "Less Than One by Joseph Brodsky, stop 13 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in New York, USA, where Joseph Brodsky lived in exile.",
    hero: "Stop 13 of 47 on the Exiled Authors: No Return Address route. The pin marks New York, USA, where Joseph Brodsky lived in exile.", books: [
    { title: "Less Than One", author: "Joseph Brodsky", isbn: "9780374520557", cover: "atlas/cover-less-than-one.jpg",
      setting: "New York, USA, where Joseph Brodsky lived in exile", note: "Expelled from the Soviet Union in 1972; made New York home.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 13): Expelled from the Soviet Union in 1972; made New York home." }
  ]}
  ,{ id: "exile-14-mexico-city", name: "Mexico City, Mexico", heading: "Exiled in Mexico City", sub: "Victor Serge, The Case of Comrade Tulayev", pageName: "Exiled in Mexico City: Victor Serge", lng: -99.1183, lat: 19.4245, area: false, cc: "MX", cont: "North America", reg: ["mexico city", "mexico", "exile", "exiled authors"],
    desc: "The Case of Comrade Tulayev by Victor Serge, stop 14 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Mexico City, Mexico, where Victor Serge lived in exile.",
    hero: "Stop 14 of 47 on the Exiled Authors: No Return Address route. The pin marks Mexico City, Mexico, where Victor Serge lived in exile.", books: [
    { title: "The Case of Comrade Tulayev", author: "Victor Serge", isbn: "9781590170649", cover: "atlas/cover-the-case-of-comrade-tulayev.jpg",
      setting: "Mexico City, Mexico, where Victor Serge lived in exile", note: "Escaped Stalin's reach and died in exile in Mexico City in 1947.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 14): Escaped Stalin's reach and died in exile in Mexico City in 1947." }
  ]}
  ,{ id: "exile-15-mexico-city", name: "Mexico City, Mexico", heading: "Exiled in Mexico City", sub: "Roberto Bolaño, The Savage Detectives", pageName: "Exiled in Mexico City: Roberto Bolaño", lng: -99.1332, lat: 19.4488, area: false, cc: "MX", cont: "North America", reg: ["mexico city", "mexico", "exile", "exiled authors"],
    desc: "The Savage Detectives by Roberto Bolaño, stop 15 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Mexico City, Mexico, where Roberto Bolaño lived in exile.",
    hero: "Stop 15 of 47 on the Exiled Authors: No Return Address route. The pin marks Mexico City, Mexico, where Roberto Bolaño lived in exile.", books: [
    { title: "The Savage Detectives", author: "Roberto Bolaño", isbn: "9780312427481", cover: "atlas/cover-the-savage-detectives.jpg",
      setting: "Mexico City, Mexico, where Roberto Bolaño lived in exile", note: "Left Chile after the 1973 coup for Mexico City.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 15): Left Chile after the 1973 coup for Mexico City." }
  ]}
  ,{ id: "exile-16-paris", name: "Paris, France", heading: "Exiled in Paris", sub: "Julio Cortázar, Hopscotch", pageName: "Exiled in Paris: Julio Cortázar", lng: 2.3364, lat: 48.8442, area: false, cc: "FR", cont: "Europe", reg: ["paris", "france", "exile", "exiled authors"],
    desc: "Hopscotch by Julio Cortázar, stop 16 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Paris, France, where Julio Cortázar lived in exile.",
    hero: "Stop 16 of 47 on the Exiled Authors: No Return Address route. The pin marks Paris, France, where Julio Cortázar lived in exile.", books: [
    { title: "Hopscotch", author: "Julio Cortázar", isbn: "9780394752846", cover: "atlas/cover-hopscotch.jpg",
      setting: "Paris, France, where Julio Cortázar lived in exile", note: "Argentine writer who moved to Paris in 1951.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 16): Argentine writer who moved to Paris in 1951." }
  ]}
  ,{ id: "exile-17-new-york", name: "New York, USA", heading: "Exiled in New York", sub: "Reinaldo Arenas, Before Night Falls", pageName: "Exiled in New York: Reinaldo Arenas", lng: -74.0212, lat: 40.7303, area: false, cc: "US", cont: "North America", reg: ["new york", "usa", "exile", "exiled authors"],
    desc: "Before Night Falls by Reinaldo Arenas, stop 17 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in New York, USA, where Reinaldo Arenas lived in exile.",
    hero: "Stop 17 of 47 on the Exiled Authors: No Return Address route. The pin marks New York, USA, where Reinaldo Arenas lived in exile.", books: [
    { title: "Before Night Falls", author: "Reinaldo Arenas", isbn: "9780140157659", cover: "atlas/cover-before-night-falls.jpg",
      setting: "New York, USA, where Reinaldo Arenas lived in exile", note: "Escaped Cuba in the 1980 Mariel boatlift and wrote this memoir in New York.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 17): Escaped Cuba in the 1980 Mariel boatlift and wrote this memoir in New York." }
  ]}
  ,{ id: "exile-18-barcelona", name: "Barcelona, Spain", heading: "Exiled in Barcelona", sub: "Cristina Peri Rossi, State of Exile", pageName: "Exiled in Barcelona: Cristina Peri Rossi", lng: 2.1734, lat: 41.3851, area: false, cc: "ES", cont: "Europe", reg: ["barcelona", "spain", "exile", "exiled authors"],
    desc: "State of Exile by Cristina Peri Rossi, stop 18 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Barcelona, Spain, where Cristina Peri Rossi lived in exile.",
    hero: "Stop 18 of 47 on the Exiled Authors: No Return Address route. The pin marks Barcelona, Spain, where Cristina Peri Rossi lived in exile.", books: [
    { title: "State of Exile", author: "Cristina Peri Rossi", isbn: "9780872864634", cover: "atlas/cover-state-of-exile.jpg",
      setting: "Barcelona, Spain, where Cristina Peri Rossi lived in exile", note: "Uruguayan poet who fled the dictatorship in 1972 for Barcelona.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 18): Uruguayan poet who fled the dictatorship in 1972 for Barcelona." }
  ]}
  ,{ id: "exile-19-beirut", name: "Beirut, Lebanon", heading: "Exiled in Beirut", sub: "Mahmoud Darwish, Unfortunately, It Was Paradise", pageName: "Exiled in Beirut: Mahmoud Darwish", lng: 35.4849, lat: 33.8857, area: false, cc: "LB", cont: "Asia", reg: ["beirut", "lebanon", "exile", "exiled authors"],
    desc: "Unfortunately, It Was Paradise by Mahmoud Darwish, stop 19 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Beirut, Lebanon, where Mahmoud Darwish lived in exile.",
    hero: "Stop 19 of 47 on the Exiled Authors: No Return Address route. The pin marks Beirut, Lebanon, where Mahmoud Darwish lived in exile.", books: [
    { title: "Unfortunately, It Was Paradise", author: "Mahmoud Darwish", isbn: "9780520237544", cover: "atlas/cover-unfortunately-it-was-paradise.jpg",
      setting: "Beirut, Lebanon, where Mahmoud Darwish lived in exile", note: "Palestinian poet living in Beirut from 1973 to 1982.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 19): Palestinian poet living in Beirut from 1973 to 1982." }
  ]}
  ,{ id: "exile-20-irvine", name: "Irvine, California", heading: "Exiled in Irvine", sub: "Ngũgĩ wa Thiong'o, Wizard of the Crow", pageName: "Exiled in Irvine: Ngũgĩ wa Thiong'o", lng: -117.8265, lat: 33.6846, area: false, cc: "US", cont: "North America", reg: ["irvine", "california", "exile", "exiled authors", "california"],
    desc: "Wizard of the Crow by Ngũgĩ wa Thiong'o, stop 20 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Irvine, California, where Ngũgĩ wa Thiong'o lived in exile.",
    hero: "Stop 20 of 47 on the Exiled Authors: No Return Address route. The pin marks Irvine, California, where Ngũgĩ wa Thiong'o lived in exile.", books: [
    { title: "Wizard of the Crow", author: "Ngũgĩ wa Thiong'o", isbn: "9781400033843", cover: "atlas/cover-wizard-of-the-crow.jpg",
      setting: "Irvine, California, where Ngũgĩ wa Thiong'o lived in exile", note: "After detention in Kenya, wrote this novel in exile while teaching at UC Irvine.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 20): After detention in Kenya, wrote this novel in exile while teaching at UC Irvine." }
  ]}
  ,{ id: "exile-21-paris", name: "Paris, France", heading: "Exiled in Paris", sub: "Gao Xingjian, Soul Mountain", pageName: "Exiled in Paris: Gao Xingjian", lng: 2.3606, lat: 48.8414, area: false, cc: "FR", cont: "Europe", reg: ["paris", "france", "exile", "exiled authors"],
    desc: "Soul Mountain by Gao Xingjian, stop 21 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Paris, France, where Gao Xingjian lived in exile.",
    hero: "Stop 21 of 47 on the Exiled Authors: No Return Address route. The pin marks Paris, France, where Gao Xingjian lived in exile.", books: [
    { title: "Soul Mountain", author: "Gao Xingjian", isbn: "9780060936235", cover: "atlas/cover-soul-mountain.jpg",
      setting: "Paris, France, where Gao Xingjian lived in exile", note: "Left China in 1987 and settled in Paris.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 21): Left China in 1987 and settled in Paris." }
  ]}
  ,{ id: "exile-22-paris", name: "Paris, France", heading: "Exiled in Paris", sub: "James Baldwin, Giovanni's Room", pageName: "Exiled in Paris: James Baldwin", lng: 2.3765, lat: 48.8538, area: false, cc: "FR", cont: "Europe", reg: ["paris", "france", "exile", "exiled authors"],
    desc: "Giovanni's Room by James Baldwin, stop 22 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Paris, France, where James Baldwin lived in exile.",
    hero: "Stop 22 of 47 on the Exiled Authors: No Return Address route. The pin marks Paris, France, where James Baldwin lived in exile.", books: [
    { title: "Giovanni's Room", author: "James Baldwin", isbn: "9780345806567", cover: "atlas/cover-giovannis-room.jpg",
      setting: "Paris, France, where James Baldwin lived in exile", note: "Self-exile in Paris, where he wrote this novel.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 22): Self-exile in Paris, where he wrote this novel." }
  ]}
  ,{ id: "exile-23-chicago", name: "Chicago, USA", heading: "Exiled in Chicago", sub: "Aleksandar Hemon, The Lazarus Project", pageName: "Exiled in Chicago: Aleksandar Hemon", lng: -87.6317, lat: 41.8943, area: false, cc: "US", cont: "North America", reg: ["chicago", "usa", "exile", "exiled authors"],
    desc: "The Lazarus Project by Aleksandar Hemon, stop 23 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Chicago, USA, where Aleksandar Hemon lived in exile.",
    hero: "Stop 23 of 47 on the Exiled Authors: No Return Address route. The pin marks Chicago, USA, where Aleksandar Hemon lived in exile.", books: [
    { title: "The Lazarus Project", author: "Aleksandar Hemon", isbn: "9781594483752", cover: "atlas/cover-the-lazarus-project.jpg",
      setting: "Chicago, USA, where Aleksandar Hemon lived in exile", note: "Bosnian writer stranded in Chicago when the 1992 war began.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 23): Bosnian writer stranded in Chicago when the 1992 war began." }
  ]}
  ,{ id: "exile-24-constanta", name: "Constanța (ancient Tomis), Romania", heading: "Exiled in Constanța", sub: "Ovid, Tristia; Ex Ponto", pageName: "Exiled in Constanța: Ovid", lng: 28.6348, lat: 44.1598, area: false, cc: "RO", cont: "Europe", reg: ["constanța", "romania", "exile", "exiled authors"],
    desc: "Tristia; Ex Ponto by Ovid, stop 24 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Constanța (ancient Tomis), Romania, where Ovid lived in exile.",
    hero: "Stop 24 of 47 on the Exiled Authors: No Return Address route. The pin marks Constanța (ancient Tomis), Romania, where Ovid lived in exile.", books: [
    { title: "Tristia; Ex Ponto", author: "Ovid", isbn: "9780674991675", cover: "atlas/cover-tristia-ex-ponto.jpg",
      setting: "Constanța (ancient Tomis), Romania, where Ovid lived in exile", note: "Banished from Rome by Augustus in 8 AD; his Black Sea verse letters founded exile literature.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 24): Banished from Rome by Augustus in 8 AD; his Black Sea verse letters founded exile literature." }
  ]}
  ,{ id: "exile-25-ravenna", name: "Ravenna, Italy", heading: "Exiled in Ravenna", sub: "Dante Alighieri, Inferno", pageName: "Exiled in Ravenna: Dante Alighieri", lng: 12.2035, lat: 44.4184, area: false, cc: "IT", cont: "Europe", reg: ["ravenna", "italy", "exile", "exiled authors"],
    desc: "Inferno by Dante Alighieri, stop 25 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Ravenna, Italy, where Dante Alighieri lived in exile.",
    hero: "Stop 25 of 47 on the Exiled Authors: No Return Address route. The pin marks Ravenna, Italy, where Dante Alighieri lived in exile.", books: [
    { title: "Inferno", author: "Dante Alighieri", isbn: "9780553213393", cover: "atlas/cover-inferno.jpg",
      setting: "Ravenna, Italy, where Dante Alighieri lived in exile", note: "Exiled from Florence in 1302; finished the Comedy in Ravenna.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 25): Exiled from Florence in 1302; finished the Comedy in Ravenna." }
  ]}
  ,{ id: "exile-26-st-peter-port", name: "St Peter Port, Guernsey", heading: "Exiled in St Peter Port", sub: "Victor Hugo, The Toilers of the Sea", pageName: "Exiled in St Peter Port: Victor Hugo", lng: -2.536, lat: 49.4557, area: false, cc: "GG", cont: "Europe", reg: ["st peter port", "guernsey", "exile", "exiled authors"],
    desc: "The Toilers of the Sea by Victor Hugo, stop 26 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in St Peter Port, Guernsey, where Victor Hugo lived in exile.",
    hero: "Stop 26 of 47 on the Exiled Authors: No Return Address route. The pin marks St Peter Port, Guernsey, where Victor Hugo lived in exile.", books: [
    { title: "The Toilers of the Sea", author: "Victor Hugo", isbn: "9780375761324", cover: "atlas/cover-the-toilers-of-the-sea.jpg",
      setting: "St Peter Port, Guernsey, where Victor Hugo lived in exile", note: "Spent 15 years of exile from Napoleon III on Guernsey.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 26): Spent 15 years of exile from Napoleon III on Guernsey." }
  ]}
  ,{ id: "exile-27-alexandria", name: "Alexandria, Egypt", heading: "Exiled in Alexandria", sub: "Judah Halevi, Selected Poems of Jehudah Halevi", pageName: "Exiled in Alexandria: Judah Halevi", lng: 29.9187, lat: 31.2001, area: false, cc: "EG", cont: "Africa", reg: ["alexandria", "egypt", "exile", "exiled authors"],
    desc: "Selected Poems of Jehudah Halevi by Judah Halevi, stop 27 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Alexandria, Egypt, where Judah Halevi lived in exile.",
    hero: "Stop 27 of 47 on the Exiled Authors: No Return Address route. The pin marks Alexandria, Egypt, where Judah Halevi lived in exile.", books: [
    { title: "Selected Poems of Jehudah Halevi", author: "Judah Halevi", isbn: "9780827600584", cover: "atlas/cover-selected-poems-of-jehudah-halevi.jpg",
      setting: "Alexandria, Egypt, where Judah Halevi lived in exile", note: "Medieval Jewish poet who left Spain in 1140 and wrote songs of longing for Zion in Alexandria.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 27): Medieval Jewish poet who left Spain in 1140 and wrote songs of longing for Zion in Alexandria." }
  ]}
  ,{ id: "exile-28-london", name: "London, England", heading: "Exiled in London", sub: "Alexander Herzen, My Past and Thoughts", pageName: "Exiled in London: Alexander Herzen", lng: -0.0997, lat: 51.4865, area: false, cc: "GB", cont: "Europe", reg: ["london", "england", "exile", "exiled authors"],
    desc: "My Past and Thoughts by Alexander Herzen, stop 28 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in London, England, where Alexander Herzen lived in exile.",
    hero: "Stop 28 of 47 on the Exiled Authors: No Return Address route. The pin marks London, England, where Alexander Herzen lived in exile.", books: [
    { title: "My Past and Thoughts", author: "Alexander Herzen", isbn: "9780520041912", cover: "atlas/cover-my-past-and-thoughts.jpg",
      setting: "London, England, where Alexander Herzen lived in exile", note: "Settled in London in the 1850s and ran his Free Russian Press there.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 28): Settled in London in the 1850s and ran his Free Russian Press there." }
  ]}
  ,{ id: "exile-29-buenos-aires", name: "Buenos Aires, Argentina", heading: "Exiled in Buenos Aires", sub: "Witold Gombrowicz, Diary", pageName: "Exiled in Buenos Aires: Witold Gombrowicz", lng: -58.3816, lat: -34.6037, area: false, cc: "AR", cont: "South America", reg: ["buenos aires", "argentina", "exile", "exiled authors"],
    desc: "Diary by Witold Gombrowicz, stop 29 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Buenos Aires, Argentina, where Witold Gombrowicz lived in exile.",
    hero: "Stop 29 of 47 on the Exiled Authors: No Return Address route. The pin marks Buenos Aires, Argentina, where Witold Gombrowicz lived in exile.", books: [
    { title: "Diary", author: "Witold Gombrowicz", isbn: "9780810107144", cover: "atlas/cover-diary.jpg",
      setting: "Buenos Aires, Argentina, where Witold Gombrowicz lived in exile", note: "War stranded the Polish writer in Buenos Aires in 1939; he stayed 24 years.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 29): War stranded the Polish writer in Buenos Aires in 1939; he stayed 24 years." }
  ]}
  ,{ id: "exile-30-san-diego", name: "San Diego, California", heading: "Exiled in San Diego", sub: "Sándor Márai, Embers", pageName: "Exiled in San Diego: Sándor Márai", lng: -117.1611, lat: 32.7157, area: false, cc: "US", cont: "North America", reg: ["san diego", "california", "exile", "exiled authors", "california"],
    desc: "Embers by Sándor Márai, stop 30 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in San Diego, California, where Sándor Márai lived in exile.",
    hero: "Stop 30 of 47 on the Exiled Authors: No Return Address route. The pin marks San Diego, California, where Sándor Márai lived in exile.", books: [
    { title: "Embers", author: "Sándor Márai", isbn: "9780375707421", cover: "atlas/cover-embers.jpg",
      setting: "San Diego, California, where Sándor Márai lived in exile", note: "Hungarian novelist who chose exile in 1948 and spent his last decades in San Diego.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 30): Hungarian novelist who chose exile in 1948 and spent his last decades in San Diego." }
  ]}
  ,{ id: "exile-31-pacific-palisades", name: "Pacific Palisades, California", heading: "Exiled in Pacific Palisades", sub: "Thomas Mann, Doctor Faustus", pageName: "Exiled in Pacific Palisades: Thomas Mann", lng: -118.5265, lat: 34.0459, area: false, cc: "US", cont: "North America", reg: ["pacific palisades", "california", "exile", "exiled authors", "california"],
    desc: "Doctor Faustus by Thomas Mann, stop 31 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Pacific Palisades, California, where Thomas Mann lived in exile.",
    hero: "Stop 31 of 47 on the Exiled Authors: No Return Address route. The pin marks Pacific Palisades, California, where Thomas Mann lived in exile.", books: [
    { title: "Doctor Faustus", author: "Thomas Mann", isbn: "9780679600428", cover: "atlas/cover-doctor-faustus.jpg",
      setting: "Pacific Palisades, California, where Thomas Mann lived in exile", note: "Fled Nazi Germany and wrote this novel on San Remo Drive.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 31): Fled Nazi Germany and wrote this novel on San Remo Drive." }
  ]}
  ,{ id: "exile-32-prague", name: "Prague, Czechia", heading: "Exiled in Prague", sub: "Marina Tsvetaeva, Selected Poems", pageName: "Exiled in Prague: Marina Tsvetaeva", lng: 14.4378, lat: 50.0755, area: false, cc: "CZ", cont: "Europe", reg: ["prague", "czechia", "exile", "exiled authors"],
    desc: "Selected Poems by Marina Tsvetaeva, stop 32 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Prague, Czechia, where Marina Tsvetaeva lived in exile.",
    hero: "Stop 32 of 47 on the Exiled Authors: No Return Address route. The pin marks Prague, Czechia, where Marina Tsvetaeva lived in exile.", books: [
    { title: "Selected Poems", author: "Marina Tsvetaeva", isbn: "9780140187595", cover: "atlas/cover-selected-poems-tsvetaeva.jpg",
      setting: "Prague, Czechia, where Marina Tsvetaeva lived in exile", note: "Left Russia in 1922 and wrote through poverty in Prague exile.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 32): Left Russia in 1922 and wrote through poverty in Prague exile." }
  ]}
  ,{ id: "exile-33-stockholm", name: "Stockholm, Sweden", heading: "Exiled in Stockholm", sub: "Nelly Sachs, O the Chimneys", pageName: "Exiled in Stockholm: Nelly Sachs", lng: 18.0426, lat: 59.32, area: false, cc: "SE", cont: "Europe", reg: ["stockholm", "sweden", "exile", "exiled authors"],
    desc: "O the Chimneys by Nelly Sachs, stop 33 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Stockholm, Sweden, where Nelly Sachs lived in exile.",
    hero: "Stop 33 of 47 on the Exiled Authors: No Return Address route. The pin marks Stockholm, Sweden, where Nelly Sachs lived in exile.", books: [
    { title: "O the Chimneys", author: "Nelly Sachs", isbn: "9780374223809", cover: "atlas/cover-o-the-chimneys.jpg",
      setting: "Stockholm, Sweden, where Nelly Sachs lived in exile", note: "Jewish poet who escaped Berlin in 1940 and wrote these poems in Stockholm.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 33): Jewish poet who escaped Berlin in 1940 and wrote these poems in Stockholm." }
  ]}
  ,{ id: "exile-34-serowe", name: "Serowe, Botswana", heading: "Exiled in Serowe", sub: "Bessie Head, When Rain Clouds Gather", pageName: "Exiled in Serowe: Bessie Head", lng: 26.71, lat: -22.3833, area: false, cc: "BW", cont: "Africa", reg: ["serowe", "botswana", "exile", "exiled authors"],
    desc: "When Rain Clouds Gather by Bessie Head, stop 34 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Serowe, Botswana, where Bessie Head lived in exile.",
    hero: "Stop 34 of 47 on the Exiled Authors: No Return Address route. The pin marks Serowe, Botswana, where Bessie Head lived in exile.", books: [
    { title: "When Rain Clouds Gather", author: "Bessie Head", isbn: "9781478607595", cover: "atlas/cover-when-rain-clouds-gather.jpg",
      setting: "Serowe, Botswana, where Bessie Head lived in exile", note: "Left apartheid South Africa in 1964 and wrote most of her work in Serowe.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 34): Left apartheid South Africa in 1964 and wrote most of her work in Serowe." }
  ]}
  ,{ id: "exile-35-cape-town", name: "Cape Town, South Africa", heading: "Exiled in Cape Town", sub: "Nuruddin Farah, Maps", pageName: "Exiled in Cape Town: Nuruddin Farah", lng: 18.4241, lat: -33.9249, area: false, cc: "ZA", cont: "Africa", reg: ["cape town", "south africa", "exile", "exiled authors"],
    desc: "Maps by Nuruddin Farah, stop 35 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Cape Town, South Africa, where Nuruddin Farah lived in exile.",
    hero: "Stop 35 of 47 on the Exiled Authors: No Return Address route. The pin marks Cape Town, South Africa, where Nuruddin Farah lived in exile.", books: [
    { title: "Maps", author: "Nuruddin Farah", isbn: "9780140296433", cover: "atlas/cover-maps.jpg",
      setting: "Cape Town, South Africa, where Nuruddin Farah lived in exile", note: "Spent 22 years in exile from Somalia.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 35): Spent 22 years in exile from Somalia." }
  ]}
  ,{ id: "exile-36-pittsburgh", name: "Pittsburgh, Pennsylvania", heading: "Exiled in Pittsburgh", sub: "Dennis Brutus, A Simple Lust", pageName: "Exiled in Pittsburgh: Dennis Brutus", lng: -80.0134, lat: 40.4313, area: false, cc: "US", cont: "North America", reg: ["pittsburgh", "pennsylvania", "exile", "exiled authors"],
    desc: "A Simple Lust by Dennis Brutus, stop 36 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Pittsburgh, Pennsylvania, where Dennis Brutus lived in exile.",
    hero: "Stop 36 of 47 on the Exiled Authors: No Return Address route. The pin marks Pittsburgh, Pennsylvania, where Dennis Brutus lived in exile.", books: [
    { title: "A Simple Lust", author: "Dennis Brutus", isbn: "9780809086788", cover: "atlas/cover-a-simple-lust.jpg",
      setting: "Pittsburgh, Pennsylvania, where Dennis Brutus lived in exile", note: "South African poet in exile who fought deportation and taught at Pittsburgh.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 36): South African poet in exile who fought deportation and taught at Pittsburgh." }
  ]}
  ,{ id: "exile-37-richmond", name: "Richmond, California", heading: "Exiled in Richmond", sub: "Shahrnush Parsipur, Women Without Men", pageName: "Exiled in Richmond: Shahrnush Parsipur", lng: -122.3477, lat: 37.9358, area: false, cc: "US", cont: "North America", reg: ["richmond", "california", "exile", "exiled authors", "california"],
    desc: "Women Without Men by Shahrnush Parsipur, stop 37 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Richmond, California, where Shahrnush Parsipur lived in exile.",
    hero: "Stop 37 of 47 on the Exiled Authors: No Return Address route. The pin marks Richmond, California, where Shahrnush Parsipur lived in exile.", books: [
    { title: "Women Without Men", author: "Shahrnush Parsipur", isbn: "9781558614529", cover: "atlas/cover-women-without-men.jpg",
      setting: "Richmond, California, where Shahrnush Parsipur lived in exile", note: "Iranian novelist who emigrated to the US in 1994 and lived in exile in Richmond.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 37): Iranian novelist who emigrated to the US in 1994 and lived in exile in Richmond." }
  ]}
  ,{ id: "exile-38-beirut", name: "Beirut, Lebanon", heading: "Exiled in Beirut", sub: "Faiz Ahmed Faiz, The Rebel's Silhouette", pageName: "Exiled in Beirut: Faiz Ahmed Faiz", lng: 35.5187, lat: 33.8857, area: false, cc: "LB", cont: "Asia", reg: ["beirut", "lebanon", "exile", "exiled authors"],
    desc: "The Rebel's Silhouette by Faiz Ahmed Faiz, stop 38 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Beirut, Lebanon, where Faiz Ahmed Faiz lived in exile.",
    hero: "Stop 38 of 47 on the Exiled Authors: No Return Address route. The pin marks Beirut, Lebanon, where Faiz Ahmed Faiz lived in exile.", books: [
    { title: "The Rebel's Silhouette", author: "Faiz Ahmed Faiz", isbn: "9780870239755", cover: "atlas/cover-the-rebels-silhouette.jpg",
      setting: "Beirut, Lebanon, where Faiz Ahmed Faiz lived in exile", note: "Pakistani poet who exiled himself to Beirut and edited Lotus there.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 38): Pakistani poet who exiled himself to Beirut and edited Lotus there." }
  ]}
  ,{ id: "exile-39-beirut", name: "Beirut, Lebanon", heading: "Exiled in Beirut", sub: "Adonis, Selected Poems", pageName: "Exiled in Beirut: Adonis", lng: 35.5018, lat: 33.91, area: false, cc: "LB", cont: "Asia", reg: ["beirut", "lebanon", "exile", "exiled authors"],
    desc: "Selected Poems by Adonis, stop 39 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Beirut, Lebanon, where Adonis lived in exile.",
    hero: "Stop 39 of 47 on the Exiled Authors: No Return Address route. The pin marks Beirut, Lebanon, where Adonis lived in exile.", books: [
    { title: "Selected Poems", author: "Adonis", isbn: "9780300153064", cover: "atlas/cover-selected-poems-adonis.jpg",
      setting: "Beirut, Lebanon, where Adonis lived in exile", note: "Fled Syria for Beirut in 1956 and shaped Arabic modernism there.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 39): Fled Syria for Beirut in 1956 and shaped Arabic modernism there." }
  ]}
  ,{ id: "exile-40-buru-island", name: "Buru Island, Indonesia", heading: "Exiled in Buru Island", sub: "Pramoedya Ananta Toer, This Earth of Mankind", pageName: "Exiled in Buru Island: Pramoedya Ananta Toer", lng: 126.65, lat: -3.4, area: false, cc: "ID", cont: "Asia", reg: ["buru island", "indonesia", "exile", "exiled authors"],
    desc: "This Earth of Mankind by Pramoedya Ananta Toer, stop 40 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Buru Island, Indonesia, where Pramoedya Ananta Toer lived in exile.",
    hero: "Stop 40 of 47 on the Exiled Authors: No Return Address route. The pin marks Buru Island, Indonesia, where Pramoedya Ananta Toer lived in exile.", books: [
    { title: "This Earth of Mankind", author: "Pramoedya Ananta Toer", isbn: "9780140256352", cover: "atlas/cover-this-earth-of-mankind.jpg",
      setting: "Buru Island, Indonesia, where Pramoedya Ananta Toer lived in exile", note: "Held as a political prisoner on Buru from 1969 to 1979; told this novel aloud to fellow prisoners.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 40): Held as a political prisoner on Buru from 1969 to 1979; told this novel aloud to fellow prisoners." }
  ]}
  ,{ id: "exile-41-london", name: "London, England", heading: "Exiled in London", sub: "Ma Jian, Red Dust", pageName: "Exiled in London: Ma Jian", lng: -0.0943, lat: 51.5246, area: false, cc: "GB", cont: "Europe", reg: ["london", "england", "exile", "exiled authors"],
    desc: "Red Dust by Ma Jian, stop 41 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in London, England, where Ma Jian lived in exile.",
    hero: "Stop 41 of 47 on the Exiled Authors: No Return Address route. The pin marks London, England, where Ma Jian lived in exile.", books: [
    { title: "Red Dust", author: "Ma Jian", isbn: "9780385720236", cover: "atlas/cover-red-dust.jpg",
      setting: "London, England, where Ma Jian lived in exile", note: "Chinese writer who moved to London in 1999.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 41): Chinese writer who moved to London in 1999." }
  ]}
  ,{ id: "exile-42-davis", name: "Davis, California", heading: "Exiled in Davis", sub: "Bei Dao, The August Sleepwalker", pageName: "Exiled in Davis: Bei Dao", lng: -121.7405, lat: 38.5449, area: false, cc: "US", cont: "North America", reg: ["davis", "california", "exile", "exiled authors", "california"],
    desc: "The August Sleepwalker by Bei Dao, stop 42 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Davis, California, where Bei Dao lived in exile.",
    hero: "Stop 42 of 47 on the Exiled Authors: No Return Address route. The pin marks Davis, California, where Bei Dao lived in exile.", books: [
    { title: "The August Sleepwalker", author: "Bei Dao", isbn: "9780811211314", cover: "atlas/cover-the-august-sleepwalker.jpg",
      setting: "Davis, California, where Bei Dao lived in exile", note: "Barred from China after 1989; taught for years at UC Davis.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 42): Barred from China after 1989; taught for years at UC Davis." }
  ]}
  ,{ id: "exile-43-new-york", name: "New York, USA", heading: "Exiled in New York", sub: "Sergei Dovlatov, The Suitcase", pageName: "Exiled in New York: Sergei Dovlatov", lng: -73.9739, lat: 40.7172, area: false, cc: "US", cont: "North America", reg: ["new york", "usa", "exile", "exiled authors"],
    desc: "The Suitcase by Sergei Dovlatov, stop 43 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in New York, USA, where Sergei Dovlatov lived in exile.",
    hero: "Stop 43 of 47 on the Exiled Authors: No Return Address route. The pin marks New York, USA, where Sergei Dovlatov lived in exile.", books: [
    { title: "The Suitcase", author: "Sergei Dovlatov", isbn: "9780802112460", cover: "atlas/cover-the-suitcase.jpg",
      setting: "New York, USA, where Sergei Dovlatov lived in exile", note: "Emigrated from the Soviet Union in 1979 into New York's Russian émigré circle.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 43): Emigrated from the Soviet Union in 1979 into New York's Russian émigré circle." }
  ]}
  ,{ id: "exile-44-amsterdam", name: "Amsterdam, Netherlands", heading: "Exiled in Amsterdam", sub: "Dubravka Ugrešić, The Ministry of Pain", pageName: "Exiled in Amsterdam: Dubravka Ugrešić", lng: 4.9041, lat: 52.3676, area: false, cc: "NL", cont: "Europe", reg: ["amsterdam", "netherlands", "exile", "exiled authors"],
    desc: "The Ministry of Pain by Dubravka Ugrešić, stop 44 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Amsterdam, Netherlands, where Dubravka Ugrešić lived in exile.",
    hero: "Stop 44 of 47 on the Exiled Authors: No Return Address route. The pin marks Amsterdam, Netherlands, where Dubravka Ugrešić lived in exile.", books: [
    { title: "The Ministry of Pain", author: "Dubravka Ugrešić", isbn: "9780060825850", cover: "atlas/cover-the-ministry-of-pain.jpg",
      setting: "Amsterdam, Netherlands, where Dubravka Ugrešić lived in exile", note: "Left Zagreb during the Yugoslav wars and settled in Amsterdam.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 44): Left Zagreb during the Yugoslav wars and settled in Amsterdam." }
  ]}
  ,{ id: "exile-45-neuchatel", name: "Neuchâtel, Switzerland", heading: "Exiled in Neuchâtel", sub: "Ágota Kristóf, The Notebook", pageName: "Exiled in Neuchâtel: Ágota Kristóf", lng: 6.9293, lat: 46.9896, area: false, cc: "CH", cont: "Europe", reg: ["neuchâtel", "switzerland", "exile", "exiled authors"],
    desc: "The Notebook by Ágota Kristóf, stop 45 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in Neuchâtel, Switzerland, where Ágota Kristóf lived in exile.",
    hero: "Stop 45 of 47 on the Exiled Authors: No Return Address route. The pin marks Neuchâtel, Switzerland, where Ágota Kristóf lived in exile.", books: [
    { title: "The Notebook", author: "Ágota Kristóf", isbn: "9780802110244", cover: "atlas/cover-the-notebook.jpg",
      setting: "Neuchâtel, Switzerland, where Ágota Kristóf lived in exile", note: "Escaped Hungary in 1956 and wrote this in French from Neuchâtel.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 45): Escaped Hungary in 1956 and wrote this in French from Neuchâtel." }
  ]}
  ,{ id: "exile-46-london", name: "London, England", heading: "Exiled in London", sub: "Guillermo Cabrera Infante, Three Trapped Tigers", pageName: "Exiled in London: Guillermo Cabrera Infante", lng: -0.1555, lat: 51.5279, area: false, cc: "GB", cont: "Europe", reg: ["london", "england", "exile", "exiled authors"],
    desc: "Three Trapped Tigers by Guillermo Cabrera Infante, stop 46 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in London, England, where Guillermo Cabrera Infante lived in exile.",
    hero: "Stop 46 of 47 on the Exiled Authors: No Return Address route. The pin marks London, England, where Guillermo Cabrera Infante lived in exile.", books: [
    { title: "Three Trapped Tigers", author: "Guillermo Cabrera Infante", isbn: "9781564783790", cover: "atlas/cover-three-trapped-tigers.jpg",
      setting: "London, England, where Guillermo Cabrera Infante lived in exile", note: "Cuban novelist exiled to Madrid, then London.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 46): Cuban novelist exiled to Madrid, then London." }
  ]}
  ,{ id: "exile-47-new-york", name: "New York, USA", heading: "Exiled in New York", sub: "José Martí, Selected Writings", pageName: "Exiled in New York: José Martí", lng: -73.9429, lat: 40.7473, area: false, cc: "US", cont: "North America", reg: ["new york", "usa", "exile", "exiled authors"],
    desc: "Selected Writings by José Martí, stop 47 on the Exiled Authors: No Return Address route of the Book & Shores Atlas, pinned in New York, USA, where José Martí lived in exile.",
    hero: "Stop 47 of 47 on the Exiled Authors: No Return Address route. The pin marks New York, USA, where José Martí lived in exile.", books: [
    { title: "Selected Writings", author: "José Martí", isbn: "9780142437049", cover: "atlas/cover-selected-writings-marti.jpg",
      setting: "New York, USA, where José Martí lived in exile", note: "Cuban poet and independence leader during his long New York exile.",
      srcUrl: "https://bookandshores.com/exiled-authors.html",
      src: "Exiled Authors: No Return Address, Book & Shores (stop 47): Cuban poet and independence leader during his long New York exile." }
  ]}

  /* B&S: Six Strange Ones route stops (Dec 19, 2026). Caring for a Corpse was removed at AE's request (Dec 10).
     Each of these books names no real place, so each stop is pinned at its press, on its own pin so the route shows only these books. */
  ,{ id: "sso-platonic-love", name: "New York, New York", heading: "Published in New York", sub: "New Directions", cardBy: "New Directions", published: true, lng: -73.962, lat: 40.748, area: true, cc: "US", cont: "North America", reg: ["new york", "new york city", "nyc", "manhattan", "new directions"],
    desc: "Platonic Love by Mieko Kanai, tr. Polly Barton, stop 1 on the Six Strange Ones route, pinned at New Directions in New York. The short stories name no single place, so the pin marks the press.", books: [
    { title: "Platonic Love", author: "Mieko Kanai, tr. Polly Barton", year: 2027, isbn: "9780811239424", cover: "9780811239424.jpg",
      setting: "Published in New York by New Directions", note: "Short stories first published in Japan in the 1970s, with no single named place, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-platonic-love.html",
      srcUrl: "https://www.ndbooks.com/about/contact/",
      src: "book-platonic-love.html (New Directions, April 2027; short stories, no single place); New Directions contact page, 80 Eighth Avenue, New York, NY 10011, https://www.ndbooks.com/about/contact/" }
  ]}
  ,{ id: "sso-cursed-thing", name: "London, England", heading: "Published in London", sub: "Octopus Publishing Group", cardBy: "Octopus Publishing Group", published: true, lng: -0.088, lat: 51.503, area: true, cc: "GB", cont: "Europe", reg: ["london", "england", "uk", "octopus"],
    desc: "Cursed Thing by Nashi, tr. Jim Rion, stop 3 on the Six Strange Ones route, pinned at Octopus in London. Octopus does not name the city in the story, so the pin marks the press.", books: [
    { title: "Cursed Thing", author: "Nashi, tr. Jim Rion", year: 2027, isbn: "9781846019180", cover: "9781846019180.jpg",
      setting: "Published in London by Octopus Publishing Group", note: "Octopus describes images of a young woman's face across the city and does not name the city, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-cursed-thing.html",
      srcUrl: "https://www.hachette.co.uk/titles/nashi/cursed-thing/9781846019180/",
      src: "Hachette UK / Octopus book listing (Cursed Thing, 9781846019180); book-cursed-thing.html (Octopus does not name the city); Octopus contact page, Carmelite House, 50 Victoria Embankment, London EC4Y 0DZ, https://www.octopusbooks.co.uk/imprint/octopus/page/contact-octopus/" }
  ]}
  ,{ id: "sso-strange-maps", name: "New York, New York", heading: "Published in New York", sub: "HarperVia", cardBy: "HarperVia", published: true, lng: -74.0, lat: 40.77, area: true, cc: "US", cont: "North America", reg: ["new york", "new york city", "nyc", "manhattan", "harpervia"],
    desc: "Strange Maps by Uketsu, tr. Jim Rion, stop 4 on the Six Strange Ones route, pinned at HarperVia in New York. HarperVia does not name the village or the town, so the pin marks the press.", books: [
    { title: "Strange Maps", author: "Uketsu, tr. Jim Rion", year: 2027, isbn: "9780063577268", cover: "9780063577268.jpg",
      setting: "Published in New York by HarperVia", note: "HarperVia names a deserted coastal village and a town and does not name either place, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-strange-maps.html",
      src: "book-strange-maps.html (HarperVia, April 2027; does not name the village or the town); HarperCollins Publishers privacy notice, 195 Broadway, New York, NY 10007, https://www.harpercollins.com/pages/privacy-notice" }
  ]}
  ,{ id: "sso-museum-of-silence", name: "New York, New York", heading: "Published in New York", sub: "Pantheon", cardBy: "Pantheon", published: true, lng: -73.956, lat: 40.77, area: true, cc: "US", cont: "North America", reg: ["new york", "new york city", "nyc", "manhattan", "pantheon"],
    desc: "The Museum of Silence by Yoko Ogawa, tr. Stephen Snyder, stop 5 on the Six Strange Ones route, pinned at Pantheon in New York. Pantheon does not name the town, so the pin marks the press.", books: [
    { title: "The Museum of Silence", author: "Yoko Ogawa, tr. Stephen Snyder", year: 2027, isbn: "9780593702062", cover: "9780593702062.jpg",
      setting: "Published in New York by Pantheon", note: "Pantheon places the story in a small, nondescript town and does not name the town, so the pin marks the press. In the Japanese Lit collection.",
      page: "book-the-museum-of-silence.html",
      src: "book-the-museum-of-silence.html (Pantheon, 8 June 2027; a small, nondescript town, unnamed); Penguin Random House, \"Headquartered in New York City,\" https://www.penguinrandomhouse.com/about-us/our-story/" }
  ]}
  /* ---- Literary Atlas routes No. 08 to No. 10 (staged) ---- */
  ,{ id: "r08-01-complex", name: "Delhi, India", lng: 77.209, lat: 28.6139, area: true, cc: "IN", cont: "Asia", reg: ["delhi", " india"], books: [
    { title: "The Complex", author: "Karan Mahajan", isbn: "9780593832905", cover: "atlas/cover-complex.jpg",
      setting: "Delhi, India", note: "A sprawling family saga set in Delhi, from the author of The Association of Small Bombs. One of the New York Times 100 Notable Books of 2026.",
      page: "bookstore.html",
      src: "Publisher and New York Times 100 Notable Books of 2026 listing" }
  ]}
  ,{ id: "r08-02-serpent", name: "Lahore and Punjab, Pakistan", lng: 74.3587, lat: 31.5204, area: true, cc: "PK", cont: "Asia", reg: ["lahore and punjab", " pakistan"], books: [
    { title: "This Is Where the Serpent Lives", author: "Daniyal Mueenuddin", isbn: "9780525655152", cover: "atlas/cover-serpent.jpg",
      setting: "Lahore and the Punjab countryside, Pakistan", note: "Linked lives across Lahore and rural Punjab, by the author of In Other Rooms, Other Wonders. One of the New York Times 100 Notable Books of 2026.",
      page: "bookstore.html",
      src: "Publisher and New York Times 100 Notable Books of 2026 listing" }
  ]}
  ,{ id: "r08-03-traveler", name: "Mainz, Germany", lng: 8.2473, lat: 49.9929, area: false, cc: "DE", cont: "Europe", reg: ["mainz", " germany"], books: [
    { title: "The Traveler", author: "Andrea Wulf", isbn: "9780593803400", cover: "atlas/cover-traveler.jpg",
      setting: "Mainz, Germany, birthplace of the naturalist and revolutionary George Forster", note: "Andrea Wulf's biography of George Forster, who sailed with Captain Cook and later joined the Mainz Republic. One of the New York Times 100 Notable Books of 2026.",
      page: "bookstore.html",
      src: "Publisher description (biography of George Forster, born in Prussia near Danzig, a leader of the Mainz Republic)" }
  ]}
  ,{ id: "r08-04-frenchmen", name: "Cambridge, Massachusetts (Harvard)", lng: -71.1167, lat: 42.377, area: false, cc: "US", cont: "North America", reg: ["cambridge", " massachusetts ", "harvard"], books: [
    { title: "The Frenchmen", author: "Emily Eakin", isbn: "9781594206320", cover: "atlas/cover-frenchmen.jpg",
      setting: "Cambridge, Massachusetts, where French theory took hold at Harvard and other American universities", note: "How French thinkers from Lévi-Strauss to Derrida reshaped American intellectual life. One of the New York Times 100 Notable Books of 2026.",
      page: "bookstore.html",
      src: "Publisher description" }
  ]}
  ,{ id: "r08-05-kin", name: "Louisiana", lng: -91.9623, lat: 30.9843, area: true, cc: "US", cont: "North America", reg: ["louisiana"], books: [
    { title: "Kin", author: "Tayari Jones", isbn: "9780525659181", cover: "atlas/cover-kin.jpg",
      setting: "Louisiana", note: "Tayari Jones's novel of two girlhood friends whose lives diverge across the South. One of the New York Times 100 Notable Books of 2026.",
      page: "bookstore.html",
      src: "Publisher description" }
  ]}
  ,{ id: "r08-06-good-people", name: "Northern Virginia", lng: -77.3, lat: 38.84, area: true, cc: "US", cont: "North America", reg: ["northern virginia"], books: [
    { title: "Good People", author: "Patmeena Sabit", isbn: "9780593801062", cover: "atlas/cover-good-people.jpg",
      setting: "Northern Virginia", note: "An Afghan American family in Northern Virginia faces suspicion after a daughter's death. One of the New York Times 100 Notable Books of 2026.",
      page: "bookstore.html",
      src: "Publisher description" }
  ]}
  ,{ id: "r08-07-it-will-come-back-to-you", name: "New York City, New York", lng: -73.9911, lat: 40.7359, area: true, cc: "US", cont: "North America", reg: ["new york city", " new york"], books: [
    { title: "It Will Come Back to You", author: "Sigrid Nunez", isbn: "9798217179152", cover: "atlas/cover-it-will-come-back-to-you.jpg",
      setting: "New York City, where many of the stories unfold", note: "The first collected stories from the National Book Award-winning author of The Friend. One of the New York Times 100 Notable Books of 2026.",
      page: "bookstore.html",
      src: "Publisher description (Riverhead)" }
  ]}
  ,{ id: "r08-08-london-falling", name: "London, England", lng: -0.126, lat: 51.509, area: true, cc: "GB", cont: "Europe", reg: ["london", " england"], books: [
    { title: "London Falling", author: "Patrick Radden Keefe", isbn: "9780385548533", cover: "atlas/cover-london-falling.jpg",
      setting: "London, England", note: "Patrick Radden Keefe investigates a teenager's death and the gilded London world behind it. One of the New York Times 100 Notable Books of 2026.",
      page: "bookstore.html",
      src: "Publisher description (Doubleday): \"the glamorous London of posh mansions and private nightclubs\"" }
  ]}
  ,{ id: "r08-09-stay-alive-berlin", name: "Berlin, Germany (1939–1945)", lng: 13.3889, lat: 52.517, area: true, cc: "DE", cont: "Europe", reg: ["berlin", " germany ", "1939–1945"], books: [
    { title: "Stay Alive: Berlin, 1939–1945", author: "Ian Buruma", isbn: "9780593654347", cover: "atlas/cover-stay-alive-berlin.jpg",
      setting: "Berlin, Germany, 1939 to 1945", note: "Everyday life in wartime Berlin, told through diaries, letters and memoirs, including those of Buruma's own father. One of the New York Times 100 Notable Books of 2026.",
      page: "bookstore.html",
      src: "Publisher description" }
  ]}
  ,{ id: "r08-10-effingers", name: "Berlin, Germany", lng: 13.4244, lat: 52.5065, area: true, cc: "DE", cont: "Europe", reg: ["berlin", " germany"], books: [
    { title: "Effingers", author: "Gabriele Tergit", isbn: "9781681379791", cover: "atlas/cover-effingers.jpg",
      setting: "Berlin, Germany, home of the Effinger and Oppner families", note: "Tergit's rediscovered 1951 saga of two German-Jewish families across three generations. One of the New York Times 100 Notable Books of 2026.",
      page: "bookstore.html",
      src: "Publisher description (NYRB Classics)" }
  ]}
  ,{ id: "r09-01-palaver", name: "Shinjuku, Tokyo, Japan", lng: 139.7034, lat: 35.6938, area: true, cc: "JP", cont: "Asia", reg: ["shinjuku", " tokyo", " japan"], books: [
    { title: "Palaver", author: "Bryan Washington", isbn: "9780374609078", cover: "atlas/cover-palaver.jpg",
      setting: "Tokyo, Japan, where a son lives and his mother comes to visit", note: "A son in Tokyo and the mother who flies in to see him, in a novel of estrangement and repair. Winner of the 2026 Los Angeles Times Book Prize for Fiction.",
      page: "bookstore.html",
      src: "Los Angeles Times Book Prizes 2026 (Fiction winner)" }
  ]}
  ,{ id: "r09-02-playworld", name: "Upper West Side, Manhattan, New York", lng: -73.981, lat: 40.774, area: true, cc: "US", cont: "North America", reg: ["upper west side", " manhattan", " new york"], books: [
    { title: "Playworld", author: "Adam Ross", isbn: "9780385351294", cover: "atlas/cover-playworld.jpg",
      setting: "Manhattan's Upper West Side, New York, in the 1980s", note: "A child actor grows up on the Upper West Side in the early 1980s. Winner of the 2026 Los Angeles Times Christopher Isherwood Prize for Autobiographical Prose.",
      page: "bookstore.html",
      src: "Los Angeles Times Book Prizes 2026 (Isherwood Prize winner)" }
  ]}
  ,{ id: "r09-03-ibis", name: "Chaguanas, Trinidad", lng: -61.4114, lat: 10.5167, area: true, cc: "TT", cont: "North America", reg: ["chaguanas", " trinidad"], books: [
    { title: "Ibis", author: "Justin Haynes", isbn: "9781419772771", cover: "atlas/cover-ibis.jpg",
      setting: "Trinidad, including the village of New Felicity near Chaguanas", note: "A debut novel of family, inheritance and myth in Trinidad. Winner of the 2026 Los Angeles Times Art Seidenbaum Award for First Fiction.",
      page: "bookstore.html",
      src: "Los Angeles Times Book Prizes 2026 (First Fiction winner)" }
  ]}
  ,{ id: "r09-04-strangers", name: "London, England", lng: -0.0922, lat: 51.5155, area: true, cc: "GB", cont: "Europe", reg: ["london", " england"], books: [
    { title: "The Strangers", author: "Ekow Eshun", isbn: "9780063450523", cover: "atlas/cover-strangers.jpg",
      setting: "London, England, where several of the five men lived and worked", note: "Five pioneering Black men, among them Ira Aldridge, and the worlds that made them. Winner of the 2026 Los Angeles Times Book Prize for Biography.",
      page: "bookstore.html",
      src: "Los Angeles Times Book Prizes 2026 (Biography winner)" }
  ]}
  ,{ id: "r09-05-life-drawing", name: "Los Angeles, California", lng: -118.2437, lat: 34.0522, area: true, cc: "US", cont: "North America", reg: ["los angeles", " california"], books: [
    { title: "Life Drawing", author: "Jaime Hernandez", isbn: "9798875000492", cover: "atlas/cover-life-drawing.jpg",
      setting: "Southern California, including Los Angeles and Oxnard", note: "Ten years of Love and Rockets, weaving two generations of Jaime Hernandez's characters. Winner of the 2026 Los Angeles Times Book Prize for Graphic Novel/Comics.",
      page: "bookstore.html",
      src: "Los Angeles Times Book Prizes 2026 (Graphic Novel/Comics winner)" }
  ]}
  ,{ id: "r09-06-there-is-no-place-for-us", name: "Atlanta, Georgia", lng: -84.388, lat: 33.749, area: true, cc: "US", cont: "North America", reg: ["atlanta", " georgia"], books: [
    { title: "There Is No Place for Us", author: "Brian Goldstone", isbn: "9780593237168", cover: "atlas/cover-there-is-no-place-for-us.jpg",
      setting: "Atlanta, Georgia", note: "Five Atlanta families working full time yet unable to keep a home. Winner of the 2026 Los Angeles Times Book Prize for Current Interest.",
      page: "bookstore.html",
      src: "Los Angeles Times Book Prizes 2026 (Current Interest winner)" }
  ]}
  ,{ id: "r09-07-born-in-flames", name: "The Bronx, New York", lng: -73.8648, lat: 40.8448, area: true, cc: "US", cont: "North America", reg: ["the bronx", " new york"], books: [
    { title: "Born in Flames", author: "Bench Ansfield", isbn: "9781324093510", cover: "atlas/cover-born-in-flames.jpg",
      setting: "The Bronx, New York", note: "How arson, insurance and redlining reshaped the Bronx and other American cities. Winner of the 2026 Los Angeles Times Book Prize for History.",
      page: "bookstore.html",
      src: "Los Angeles Times Book Prizes 2026 (History winner)" }
  ]}
  ,{ id: "r09-08-the-correspondent", name: "Maryland", lng: -76.6413, lat: 39.0458, area: true, cc: "US", cont: "North America", reg: ["maryland"], books: [
    { title: "The Correspondent", author: "Virginia Evans", isbn: "9798890984203", cover: "atlas/cover-the-correspondent.jpg",
      setting: "Maryland, where the letter-writer Sybil Van Antwerp lives", note: "An epistolary novel told through the letters of a retired lawyer in her seventies. Winner of the 2026 Los Angeles Times Book Prize for Audiobook.",
      page: "bookstore.html",
      src: "Slate review, Jan 2026 (Sybil Van Antwerp, \"living in Maryland\"); Los Angeles Times Book Prizes 2026 (Audiobook winner)" }
  ]}
  ,{ id: "r09-09-el-dorado-drive", name: "Suburban Detroit, Michigan", lng: -83.2219, lat: 42.4734, area: true, cc: "US", cont: "North America", reg: ["suburban detroit", " michigan"], books: [
    { title: "El Dorado Drive", author: "Megan Abbott", isbn: "9780593084984", cover: "atlas/cover-el-dorado-drive.jpg",
      setting: "The moneyed suburbs of Detroit, Michigan", note: "Three sisters in Detroit's declining suburbs are drawn into a women-led pyramid scheme. Winner of the 2026 Los Angeles Times Book Prize for Mystery/Thriller.",
      page: "bookstore.html",
      src: "Penguin Random House description (\"the moneyed suburbs of Detroit\"); Los Angeles Times Book Prizes 2026 (Mystery/Thriller winner)" }
  ]}
  ,{ id: "r09-10-luminous", name: "Seoul, Korea", lng: 126.978, lat: 37.5665, area: true, cc: "KR", cont: "Asia", reg: ["seoul", " korea"], books: [
    { title: "Luminous", author: "Silvia Park", isbn: "9781668021675", cover: "atlas/cover-luminous.jpg",
      setting: "A near-future reunified Korea", note: "Three siblings, two human and one robot, in a near-future reunified Korea. Winner of the 2026 Los Angeles Times Book Prize for Science Fiction, Fantasy & Speculative Fiction.",
      page: "bookstore.html",
      src: "Wikipedia (\"Set in Korea\"); Los Angeles Times Book Prizes 2026 (SF/Fantasy winner)" }
  ]}
  ,{ id: "r10-01-chess-story", name: "Buenos Aires, Argentina", lng: -58.3816, lat: -34.6037, area: false, cc: "AR", cont: "South America", reg: ["buenos aires", " argentina"], books: [
    { title: "Chess Story", author: "Stefan Zweig", isbn: "9781782270959", cover: "atlas/cover-chess-story.jpg",
      setting: "A passenger ship bound for Buenos Aires, Argentina", note: "Zweig's last work, a duel of minds aboard a ship to Buenos Aires, written before his death in Brazil. Pushkin Press.",
      page: "bookstore.html",
      src: "Publisher description (Pushkin Press)" }
  ]}
  ,{ id: "r10-02-the-years", name: "Paris, France", lng: 2.3522, lat: 48.8566, area: true, cc: "FR", cont: "Europe", reg: ["paris", " france"], books: [
    { title: "The Years", author: "Annie Ernaux (translated by Alison L. Strayer)", isbn: "9781910695784", cover: "atlas/cover-the-years.jpg",
      setting: "France, from postwar Normandy to Paris", note: "Ernaux's collective autobiography of France from the 1940s to the 2000s. Fitzcarraldo Editions.",
      page: "bookstore.html",
      src: "Publisher description (Fitzcarraldo Editions)" }
  ]}
  ,{ id: "r10-03-elena-knows", name: "Buenos Aires, Argentina", lng: -58.4333, lat: -34.6158, area: true, cc: "AR", cont: "South America", reg: ["buenos aires", " argentina"], books: [
    { title: "Elena Knows", author: "Claudia Piñeiro (translated by Frances Riddle)", isbn: "9781999368432", cover: "atlas/cover-elena-knows.jpg",
      setting: "Buenos Aires, Argentina", note: "A mother with Parkinson's crosses Buenos Aires to learn the truth about her daughter's death. Charco Press.",
      page: "bookstore.html",
      src: "Publisher description (Charco Press)" }
  ]}
  ,{ id: "r10-04-mussel-feast", name: "West Berlin, Germany", lng: 13.32, lat: 52.506, area: true, cc: "DE", cont: "Europe", reg: ["west berlin", " germany"], books: [
    { title: "The Mussel Feast", author: "Birgit Vanderbeke (translated by Jamie Bulloch)", isbn: "9781908670083", cover: "atlas/cover-mussel-feast.jpg",
      setting: "West Berlin, Germany", note: "A family waits at the dinner table for a father who never arrives. Peirene Press.",
      page: "bookstore.html",
      src: "Publisher description (Peirene Press)" }
  ]}
  ,{ id: "r10-05-tokyo-ueno-station", name: "Ueno Park, Tokyo, Japan", lng: 139.7734, lat: 35.7148, area: true, cc: "JP", cont: "Asia", reg: ["ueno park", " tokyo", " japan"], books: [
    { title: "Tokyo Ueno Station", author: "Yū Miri (translated by Morgan Giles)", isbn: "9781911284161", cover: "atlas/cover-tokyo-ueno-station.jpg",
      setting: "Ueno Park, Tokyo, Japan", note: "The ghost of a homeless laborer remembers his life in the park beside Ueno Station. Tilted Axis Press; winner of the National Book Award for Translated Literature.",
      page: "bookstore.html",
      src: "Publisher description (Tilted Axis Press)" }
  ]}
  ,{ id: "r10-06-heart-lamp", name: "Karnataka, India", lng: 77.5946, lat: 12.9716, area: true, cc: "IN", cont: "Asia", reg: ["karnataka", " india"], books: [
    { title: "Heart Lamp", author: "Banu Mushtaq (translated by Deepa Bhasthi)", isbn: "9781916751163", cover: "atlas/cover-heart-lamp.jpg",
      setting: "Southern Karnataka, India", note: "Stories of women's lives in southern India. And Other Stories; winner of the 2025 International Booker Prize.",
      page: "bookstore.html",
      src: "Publisher description (And Other Stories)" }
  ]}
  ,{ id: "r10-07-the-employees", name: "Copenhagen, Denmark", heading: "Published in Copenhagen", sub: "Lolli Editions", cardBy: "Lolli Editions", published: true, lng: 12.5683, lat: 55.6761, area: false, cc: "DK", cont: "Europe", reg: ["copenhagen", " denmark"], books: [
    { title: "The Employees", author: "Olga Ravn (translated by Martin Aitken)", isbn: "9781999992880", cover: "atlas/cover-the-employees.jpg",
      setting: "Published in Copenhagen, Denmark, by Lolli Editions", note: "Statements from the human and humanoid crew of a spaceship. Published in Copenhagen by Lolli Editions.",
      page: "bookstore.html",
      src: "Publisher (Lolli Editions, Copenhagen); no single Earth setting named" }
  ]}
  ,{ id: "r10-08-death-in-persia", name: "Tehran, Iran", lng: 51.389, lat: 35.6892, area: true, cc: "IR", cont: "Asia", reg: ["tehran", " iran"], books: [
    { title: "Death in Persia", author: "Annemarie Schwarzenbach (translated by Lucy Renner Jones)", isbn: "9780857428233", cover: "atlas/cover-death-in-persia.jpg",
      setting: "Persia (Iran), including Tehran", note: "Schwarzenbach's 1930s travels through Persia, written in spare, searching prose. Seagull Books.",
      page: "bookstore.html",
      src: "Publisher description (Seagull Books)" }
  ]}
  ,{ id: "r10-09-standing-heavy", name: "Paris, France", lng: 2.295, lat: 48.8738, area: true, cc: "FR", cont: "Europe", reg: ["paris", " france"], books: [
    { title: "Standing Heavy", author: "Gauz' (translated by Frank Wynne)", isbn: "9781771966009", cover: "atlas/cover-standing-heavy.jpg",
      setting: "Paris, France, where Ivorian security guards keep watch in department stores", note: "Three generations of Ivorian guards in Paris, seen from the shop floor. MacLehose Press.",
      page: "bookstore.html",
      src: "Publisher description (MacLehose Press)" }
  ]}
  ,{ id: "r10-10-yugoslavia-my-fatherland", name: "Ljubljana, Slovenia", lng: 14.5058, lat: 46.0569, area: true, cc: "SI", cont: "Europe", reg: ["ljubljana", " slovenia"], books: [
    { title: "Yugoslavia, My Fatherland", author: "Goran Vojnović (translated by Olivia Hellewell)", isbn: "9781908236272", cover: "atlas/cover-yugoslavia-my-fatherland.jpg",
      setting: "Ljubljana, Slovenia, and the former Yugoslavia", note: "A son searches for his father, a Yugoslav army officer gone missing, across the former Yugoslavia. Istros Books.",
      page: "bookstore.html",
      src: "Publisher description (Istros Books)" }
  ]}
  /* ---- Literary Atlas route No. 12: War in the Age of AI: 2026 to Present (ten books and five article stops). AE, Dec 23, 2026. ---- */
  ,{ id: "r12-01-machine-and-the-microchip", name: "Veldhoven, Netherlands", lng: 5.4028, lat: 51.4186, area: false, cc: "NL", cont: "Europe", reg: ["veldhoven", "netherlands", "asml"], books: [
    { title: "The Machine and the Microchip: Inside the Secret War for Global High-Tech Supremacy", author: "Cagan Koc and Diederik Baazil", isbn: "9780262064149", cover: "atlas/cover-the-machine-and-the-microchip.jpg",
      setting: "Veldhoven, Netherlands, home of ASML, the Dutch maker of the chipmaking machines at the center of the book", note: "How ASML, the Dutch company that makes the machines for the world's most advanced microchips, and TSMC in Taiwan became central to the global balance of power. The MIT Press; publishes January 5, 2027.",
      page: "bookstore.html",
      src: "Penguin Random House description (ASML, a Dutch company); ASML locations page (global headquarters, Veldhoven); Scribe interview with the authors" }
  ]}
  ,{ id: "r12-02-deep-unlearning", name: "Ethiopia", lng: 39.6, lat: 9.0, area: true, cc: "ET", cont: "Africa", reg: ["ethiopia"], books: [
    { title: "Deep Unlearning: The Rise of AI and the Radicalization of a Tech Idealist", author: "Timnit Gebru", isbn: "9781668093078", cover: "atlas/cover-deep-unlearning.jpg",
      setting: "Ethiopia, which Gebru fled as a child during the 1998 Ethiopian-Eritrean war", note: "Part memoir and part manifesto, from Gebru's childhood flight from the war in Ethiopia to her work on bias in large language models at Google. One Signal; publishes February 16, 2027.",
      page: "bookstore.html",
      src: "Simon & Schuster description; Library Journal (before she fled the war in Ethiopia)" }
  ]}
  ,{ id: "r12-03-global-order", name: "Hiroshima, Japan", lng: 132.4553, lat: 34.3853, area: false, cc: "JP", cont: "Asia", reg: ["hiroshima", "japan"], books: [
    { title: "Global Order in the Age of Artificial Intelligence", author: "Edited by Emilia Justyna Powell and Jarek Nabrzyski", isbn: "9780197856178", cover: "atlas/cover-global-order-in-the-age-of-artificial-intelligence.jpg",
      setting: "Hiroshima, Japan, namesake of the Hiroshima AI Process", note: "An edited volume on how AI is reshaping international relations, security, international law, governance and ethics. Oxford University Press; US hardcover ships February 2, 2027.",
      page: "bookstore.html#war-in-the-age-of-ai", buy: "https://global.oup.com/academic/product/global-order-in-the-age-of-artificial-intelligence-9780197856178", buyLabel: "Publisher page",
      src: "Oxford University Press contents (chapter 2, What Brought Us the Hiroshima AI Framework?, Merve Hickok)" }
  ]}
  ,{ id: "r12-04-robots-in-command", name: "The Pentagon, Arlington, Virginia", lng: -77.0559, lat: 38.8719, area: false, cc: "US", cont: "North America", reg: ["pentagon", "arlington", "virginia"], books: [
    { title: "Robots in Command: AI Weapons and the Perilous Future of Warfare", author: "Michael T. Klare", isbn: "9780674296428", cover: "atlas/cover-robots-in-command.jpg",
      setting: "The Pentagon, whose assurances that a human will always stay in the loop the book examines", note: "Klare warns that growing reliance on autonomous weapons will push battlefield decisions toward AI, raising the risks of civilian casualties and nuclear escalation. Harvard University Press; publishes May 11, 2027.",
      page: "bookstore.html#war-in-the-age-of-ai", buy: "https://www.hup.harvard.edu/books/9780674296428", buyLabel: "Publisher page",
      src: "Harvard University Press description (The Pentagon insists there will always be a human in the loop)" }
  ]}
  ,{ id: "r12-05-algorithms-of-war", name: "Gaza", lng: 34.4, lat: 31.42, area: true, cc: "PS", cont: "Asia", reg: ["gaza", "palestine"], books: [
    { title: "Algorithms of War: The Human Cost of AI in Conflict", author: "Luke Moffett", isbn: "9781529251937", cover: "atlas/cover-algorithms-of-war.jpg",
      setting: "Gaza, one of the conflicts whose testimony the book draws on, alongside Ukraine", note: "Drawing on testimony from conflicts including Ukraine and Gaza, Moffett examines the human cost of AI in war and argues for accountability centered on the people affected. Bristol University Press, 2026.",
      page: "bookstore.html",
      src: "Bristol University Press description (testimony from conflicts around the world, such as Ukraine and Gaza)" }
  ]}
  ,{ id: "r12-06-requiem-for-gaza", name: "Gaza", lng: 34.47, lat: 31.5, area: true, cc: "PS", cont: "Asia", reg: ["gaza", "palestine"], books: [
    { title: "Requiem for Gaza", author: "Chris Hedges and Joe Sacco", isbn: "9798875002724", cover: "atlas/cover-requiem-for-gaza.jpg",
      setting: "Gaza, told through the testimony of Palestinian families who had recently left it", note: "Hedges and Sacco interviewed 29 Palestinian families in Cairo in the spring of 2025 and set down their testimony in words and drawings. Fantagraphics, 2026.",
      page: "bookstore.html",
      src: "Fantagraphics description (29 Palestinian families who had recently left Gaza)" }
  ]}
  ,{ id: "r12-07-when-we-see-you-again", name: "Jerusalem", lng: 35.2137, lat: 31.7683, area: false, cc: "IL", cont: "Asia", reg: ["jerusalem"], books: [
    { title: "When We See You Again", author: "Rachel Goldberg-Polin", isbn: "9798217198009", cover: "atlas/cover-when-we-see-you-again.jpg",
      setting: "Jerusalem, where the author lives", note: "Rachel Goldberg-Polin's memoir of grief and love after her son Hersh was taken hostage on October 7, 2023. Random House, 2026.",
      page: "bookstore.html",
      src: "Penguin Random House author note (lives in Jerusalem); Hadassah Magazine review, August 2026" }
  ]}
  ,{ id: "r12-08-land-of-tears-and-hope", name: "Kyiv, Ukraine", lng: 30.5234, lat: 50.4501, area: false, cc: "UA", cont: "Europe", reg: ["kyiv", "kiev", "ukraine"], books: [
    { title: "The Land of Tears and Hope: The Ukrainian Story", author: "Illia Ponomarenko", isbn: "9781639738786", cover: "atlas/cover-the-land-of-tears-and-hope.jpg",
      setting: "Ukraine, ending in postwar Kyiv by Saint Sophia Cathedral", note: "A popular history of Ukraine by the front-line reporter Illia Ponomarenko, reaching back more than a thousand years to the present of Russia's invasion. Bloomsbury, 2026.",
      page: "bookstore.html",
      src: "Bloomsbury description; the author's post on the book's ending (postwar Kyiv, by Saint Sophia Cathedral)" }
  ]}
  ,{ id: "r12-09-never-say-war", name: "Moscow, Russia", lng: 37.66, lat: 55.74, area: false, cc: "RU", cont: "Europe", reg: ["moscow", "russia"], books: [
    { title: "Never Say War: Life in Russia Today", author: "Åsne Seierstad", isbn: "9780316613736", cover: "atlas/cover-never-say-war.jpg",
      setting: "Russia, from the Arctic north to Moscow and the big cities", note: "Seierstad's portrait of ordinary Russians living under an increasingly authoritarian regime, from the impoverished Arctic north to the cultural elites of the big cities. Little, Brown and Company; publishes January 12, 2027.",
      page: "bookstore.html#war-in-the-age-of-ai", buy: "https://www.littlebrown.com/titles/asne-seierstad/never-say-war/9780316613736/", buyLabel: "Publisher page",
      src: "Little, Brown description; review quoted by the publisher (St. Petersburg, Moscow, and Siberia)" }
  ]}
  ,{ id: "r12-10-war-is-interested-in-you", name: "New Haven, Connecticut", heading: "Published in New Haven", sub: "Yale University Press", cardBy: "Yale University Press", published: true, lng: -72.9279, lat: 41.3083, area: false, cc: "US", cont: "North America", reg: ["new haven", "connecticut", "yale"], books: [
    { title: "War Is Interested in You: The Breakdown of International Order and the Threat of World War Three", author: "Gideon Rachman", isbn: "9780300289831", cover: "atlas/cover-war-is-interested-in-you.jpg",
      setting: "Published in New Haven by Yale University Press", note: "Rachman, the Financial Times chief foreign affairs columnist, examines the growing number of conflicts around the world, how they developed, and where they might lead. Yale University Press; publishes February 23, 2027.",
      page: "bookstore.html",
      src: "Yale University Press (302 Temple Street, New Haven, CT); the description names regions only" }
  ]}
  ,{ id: "r12-a1-costa-mesa", name: "Costa Mesa, California", lng: -117.9187, lat: 33.6411, area: false, cc: "US", cont: "North America", reg: ["costa mesa", "california", "anduril"], books: [
    { title: "Exclusive: Major Republican fundraiser winning contracts from Trump administration, emails reveal", author: "Aram Roston, The Guardian, August 6, 2026", article: true, cover: "atlas/article-guardian-luckey.jpg",
      setting: "Costa Mesa, California, where Anduril, Palmer Luckey's defense company, has its headquarters", note: "Drawing on dozens of emails, the Guardian reports that Palmer Luckey has become a major Republican fundraiser while Anduril won major Pentagon contracts. The Guardian notes that Luckey declined an interview. Background: Dexter Filkins, Is the U.S. Ready for the Next War?, The New Yorker, July 2025.",
      buy: "https://www.theguardian.com/us-news/2026/aug/06/exclusive-palmer-luckey-political-fundraising", buyLabel: "Read the article",
      src: "The Guardian, August 6, 2026 (Anduril's headquarters in Costa Mesa, California)",
      srcUrl: "https://www.theguardian.com/us-news/2026/aug/06/exclusive-palmer-luckey-political-fundraising" }
  ]}
  ,{ id: "r12-a2-beijing", name: "Beijing, China", lng: 116.4074, lat: 39.9042, area: false, cc: "CN", cont: "Asia", reg: ["beijing", "china"], books: [
    { title: "The A.I. Emergency Is Here: Break Glass Now", author: "Thomas L. Friedman, The New York Times, December 8, 2026", article: true, cover: "atlas/article-friedman-ai-emergency.jpg",
      setting: "Beijing, which stands for China in Friedman's argument about the two AI superpowers", note: "Friedman argues that the United States and China, the two AI superpowers, must reckon with an AI emergency that is already here. The New York Times opinion column.",
      buy: "https://www.nytimes.com/2026/12/08/opinion/china-us-artificial-intelligence-cyberwarfare-encryption.html", buyLabel: "Read the article",
      src: "The New York Times, December 8, 2026; free syndicated copy, The Seattle Times, December 13, 2026, https://www.seattletimes.com/opinion/the-ai-emergency-is-here-break-glass-now/",
      srcUrl: "https://www.nytimes.com/2026/12/08/opinion/china-us-artificial-intelligence-cyberwarfare-encryption.html" }
  ]}
  ,{ id: "r12-a3-iran", name: "Iran", lng: 53.688, lat: 32.4279, area: true, cc: "IR", cont: "Asia", reg: ["iran"], books: [
    { title: "AI Plays Major Role in the War on Iran", author: "Michael T. Klare, Arms Control Today, May 2026", article: true, cover: "atlas/article-klare-ai-war-on-iran.jpg",
      setting: "Iran, the country at the center of the article", note: "Klare reports on the major role artificial intelligence played in the war on Iran. Arms Control Today, May 2026.",
      buy: "https://www.armscontrol.org/act/2026-05/news/ai-plays-major-role-war-iran", buyLabel: "Read the article",
      src: "Arms Control Today, May 2026 (the article names Iran)",
      srcUrl: "https://www.armscontrol.org/act/2026-05/news/ai-plays-major-role-war-iran" }
  ]}
  ,{ id: "r12-a4-zaporizhzhia", name: "Zaporizhzhia, Ukraine", lng: 35.1396, lat: 47.8388, area: false, cc: "UA", cont: "Europe", reg: ["zaporizhzhia", "ukraine"], books: [
    { title: "'Attacks will be fully autonomous': Russia, Ukraine race towards AI warfare", author: "Federica Marsi and Mansur Mirovalev, Al Jazeera, September 14, 2026", article: true, cover: "atlas/article-al-jazeera-autonomous-attacks.jpg",
      setting: "Zaporizhzhia, Ukraine, where a Russian drone strike in July is cited as the first recorded fully autonomous attack", note: "Al Jazeera reports on the race between Russia and Ukraine toward AI-driven, fully autonomous attacks. September 14, 2026.",
      buy: "https://www.aljazeera.com/news/2026/9/14/attacks-will-be-fully-autonomous-russia-ukraine-race-towards-ai-warfare", buyLabel: "Read the article",
      src: "Al Jazeera, September 14, 2026 (a gas station in the southern Ukrainian city of Zaporizhzhia)",
      srcUrl: "https://www.aljazeera.com/news/2026/9/14/attacks-will-be-fully-autonomous-russia-ukraine-race-towards-ai-warfare" }
  ]}
  ,{ id: "r12-a5-geneva", name: "Geneva, Switzerland", lng: 6.18, lat: 46.22, area: false, cc: "CH", cont: "Europe", reg: ["geneva", "switzerland"], books: [
    { title: "Autonomous Weapons Deliberations Reach a Turning Point", author: "Michael T. Klare, Arms Control Today, December 2026", article: true, cover: "atlas/article-klare-autonomous-weapons-geneva.jpg",
      setting: "Geneva, Switzerland, where a UN conference on autonomous weapons met in November 2026", note: "Klare reports that a UN conference on autonomous weapons in Geneva failed to adopt plans to negotiate binding restraints on such weapons. Arms Control Today, December 2026.",
      buy: "https://www.armscontrol.org/act/2026-12/news/autonomous-weapons-deliberations-reach-turning-point", buyLabel: "Read the article",
      src: "Arms Control Today, December 2026 (a meeting in Geneva Nov. 16-20)",
      srcUrl: "https://www.armscontrol.org/act/2026-12/news/autonomous-weapons-deliberations-reach-turning-point" }
  ]}
  /* ---- Literary Atlas route No. 11: Indian Yogis & the Yogic Tradition (ten books). AE, Dec 23, 2026. ---- */
  ,{ id: "r11-01-autobiography-of-a-yogi", name: "Serampore, West Bengal, India", lng: 88.3417, lat: 22.755, area: false, cc: "IN", cont: "Asia", reg: ["serampore", "west bengal", "india"], books: [
    { title: "Autobiography of a Yogi", author: "Paramahansa Yogananda", isbn: "9780876120835", cover: "9780876120835.jpg",
      setting: "Serampore, West Bengal, the hermitage of Yogananda's guru Sri Yukteswar", note: "Yogananda's 1946 memoir tells of his childhood in India, his years with his guru Sri Yukteswar, his encounters with saints and yogis, and his later life teaching Kriya Yoga in America.",
      page: "bookstore.html",
      src: "Autobiography of a Yogi, chapters 12 and 19 (Serampore hermitage of Sri Yukteswar); Open Library ISBN record" }
  ]}
  ,{ id: "r11-02-jesus-lived-in-india", name: "Roza Bal shrine, Srinagar, Kashmir, India", lng: 74.8164, lat: 34.0942, area: false, cc: "IN", cont: "Asia", reg: ["srinagar", "kashmir", "roza bal", "india"], books: [
    { title: "Jesus Lived in India: His Unknown Life Before and After the Crucifixion", author: "Holger Kersten", isbn: "9780143028291", cover: "atlas/cover-jesus-lived-in-india.jpg",
      setting: "The Roza Bal shrine in Khanyar, Srinagar, Kashmir, the tomb the book discusses", note: "Holger Kersten argues that Jesus survived the crucifixion and later lived in India, and he examines traditions surrounding a tomb in Srinagar, Kashmir. Historians do not accept this claim.",
      page: "bookstore.html",
      src: "Penguin India (ISBN 9780143028291); Internet Archive scan of the 2001 Penguin edition (section \"The Tomb of Jesus in Srinagar\")" }
  ]}
  ,{ id: "r11-03-unknown-life-of-jesus-christ", name: "Hemis Monastery, Ladakh, India", lng: 77.7028, lat: 33.9125, area: false, cc: "IN", cont: "Asia", reg: ["hemis", "ladakh", "india"], books: [
    { title: "The Unknown Life of Jesus Christ", author: "Nicolas Notovitch (translated by Virchand R. Gandhi)", isbn: "9780486468532", cover: "atlas/cover-the-unknown-life-of-jesus-christ.jpg",
      setting: "Hemis Monastery, Ladakh, where Notovitch said he saw the manuscript he describes", note: "First published in 1894, Notovitch's book claims that Jesus spent his unrecorded years in India and Tibet, and that the author found an account of this in a manuscript at Hemis Monastery in Ladakh. The claim was disputed from the start. Max Müller challenged it, and the chief lama at Hemis replied that the monastery held no such documents. Modern scholars regard the account as fabricated.",
      page: "bookstore.html",
      src: "Dover Publications paperback, ISBN 9780486468532; Wikipedia, Nicolas Notovitch" }
  ]}
  ,{ id: "r11-04-gandhi-autobiography", name: "Porbandar, Gujarat, India", lng: 69.6565, lat: 21.6505, area: false, cc: "IN", cont: "Asia", reg: ["porbandar", "gujarat", "india"], books: [
    { title: "An Autobiography: The Story of My Experiments with Truth", author: "M. K. Gandhi (translated by Mahadev Desai)", isbn: "9780807059098", cover: "atlas/cover-gandhi-an-autobiography.jpg",
      setting: "Porbandar, Gujarat, where Gandhi was born on October 2, 1869", note: "Gandhi's autobiography, written in Gujarati and serialized in the 1920s, follows his childhood in Porbandar, his years in London and South Africa, and his development of satyagraha and nonviolent resistance.",
      page: "bookstore.html",
      src: "The Story of My Experiments with Truth, Part 1, Chapter 1 (\"I was born at Porbandar\"); Open Library ISBN:9780807059098" }
  ]}
  ,{ id: "r11-05-adiyogi", name: "Adiyogi Shiva bust, Isha Yoga Center, Coimbatore, Tamil Nadu, India", lng: 76.7406, lat: 10.9724, area: false, cc: "IN", cont: "Asia", reg: ["coimbatore", "isha", "adiyogi", "tamil nadu", "india"], books: [
    { title: "Adiyogi: The Source of Yoga", author: "Sadhguru and Arundhathi Subramaniam", isbn: "9789352643929", cover: "atlas/cover-adiyogi.jpg",
      setting: "The Adiyogi Shiva bust at the Isha Yoga Center, Coimbatore, where the book was launched in 2017", note: "Sadhguru, with Arundhathi Subramaniam, presents Shiva as Adiyogi, the first yogi, and reflects on yoga's origins, practice and meaning.",
      page: "bookstore.html",
      src: "HarperCollins India, Adiyogi; Wikipedia, Adiyogi Shiva bust" }
  ]}
  ,{ id: "r11-06-purana-purusha", name: "Varanasi, Uttar Pradesh, India", lng: 83.0076, lat: 25.3356, area: false, cc: "IN", cont: "Asia", reg: ["varanasi", "benares", "uttar pradesh", "india"], books: [
    { title: "Purana Purusha: Yogiraj Sri Shama Churn Lahiree (A Complete Biography)", author: "Ashoke Kumar Chatterjee", isbn: "9788194137474", cover: "atlas/cover-purana-purusha.jpg",
      setting: "Varanasi (Benares), where Lahiri Mahasaya lived and died in 1895", note: "A biography of Lahiri Mahasaya (1828–1895), the Varanasi householder yogi who revived Kriya Yoga, written by a devotee in the Kriya Yoga lineage.",
      page: "bookstore.html",
      src: "Motilal Banarsidass (ISBN 9788194137474); Wikipedia, Lahiri Mahasaya" }
  ]}
  ,{ id: "r11-07-sri-babaji", name: "Dunagiri, near Ranikhet, Kumaon Himalaya, Uttarakhand, India", lng: 79.4483, lat: 29.8231, area: false, cc: "IN", cont: "Asia", reg: ["dunagiri", "ranikhet", "kumaon", "uttarakhand", "india"], books: [
    { title: "Sri Babaji: Immortal Yogi of the Himalaya", author: "Romola Butalia", isbn: "9789393214751", cover: "atlas/cover-sri-babaji.jpg",
      setting: "Dunagiri, in the Kumaon Himalaya, where tradition places Lahiri Mahasaya's first reported encounter with Babaji in 1861", note: "Romola Butalia explores the traditions, pilgrimage places and accounts surrounding the Himalayan yogi Babaji, drawing on her travels in the Himalaya.",
      page: "bookstore.html",
      src: "India Travelogue, Sri Babaji; Wikipedia, Mahavatar Babaji" }
  ]}
  ,{ id: "r11-08-upanishads", name: "Published in Tomales, California, by Nilgiri Press", heading: "Published in Tomales", sub: "Nilgiri Press", cardBy: "Nilgiri Press", published: true, lng: -122.9063, lat: 38.2468, area: false, cc: "US", cont: "North America", reg: ["tomales", "california", "nilgiri press"], books: [
    { title: "The Upanishads", author: "Translated by Eknath Easwaran", isbn: "9781586380212", cover: "atlas/cover-the-upanishads-easwaran.jpg",
      setting: "Published in Tomales, California by Nilgiri Press", note: "Eknath Easwaran's translation of the principal Upanishads, the ancient Indian dialogues on the self and ultimate reality, with his introductions.",
      page: "bookstore.html",
      src: "Nilgiri Press, publishing arm of the Blue Mountain Center of Meditation, Tomales, California; Open Library" }
  ]}
  ,{ id: "r11-09-yoga-sutras", name: "Published in New York by North Point Press", heading: "Published in New York", sub: "North Point Press", cardBy: "North Point Press", published: true, lng: -74.006, lat: 40.7127, area: false, cc: "US", cont: "North America", reg: ["new york", "north point press"], books: [
    { title: "The Yoga Sutras of Patanjali", author: "Translated and with commentary by Edwin F. Bryant", isbn: "9780865477360", cover: "atlas/cover-the-yoga-sutras-of-patanjali-bryant.jpg",
      setting: "Published in New York by North Point Press", note: "Edwin F. Bryant's translation of Patanjali's Yoga Sutras, the foundational text of classical yoga, with commentary drawing on the traditional Sanskrit commentators.",
      page: "bookstore.html",
      src: "Open Library ISBN:9780865477360 (North Point Press, New York, 2009)" }
  ]}
  ,{ id: "r11-10-roots-of-yoga", name: "Published in London by Penguin Classics", heading: "Published in London", sub: "Penguin Classics", cardBy: "Penguin Classics", published: true, lng: -0.1278, lat: 51.5074, area: false, cc: "GB", cont: "Europe", reg: ["london", "penguin classics"], books: [
    { title: "Roots of Yoga", author: "Translated and edited by James Mallinson and Mark Singleton", isbn: "9780241253045", cover: "atlas/cover-roots-of-yoga.jpg",
      setting: "Published in London by Penguin Classics", note: "A collection of new translations from more than a hundred Sanskrit and other premodern yoga texts, covering posture, breath, mantra, meditation and the subtle body.",
      page: "bookstore.html",
      src: "Penguin Random House US (ISBN 9780241253045); penguin.co.uk" }
  ]}
  /* ---- Literary Atlas route No. 13: Nuclear Weapons & the Atomic Age (ten books). AE, Dec 23, 2026. ---- */
  ,{ id: "r13-01-american-prometheus", name: "Los Alamos, New Mexico", lng: -106.2989, lat: 35.8814, area: false, cc: "US", cont: "North America", reg: ["los alamos", "new mexico"], books: [
    { title: "American Prometheus: The Triumph and Tragedy of J. Robert Oppenheimer", author: "Kai Bird and Martin J. Sherwin", isbn: "9780375726262", cover: "atlas/cover-american-prometheus.jpg",
      setting: "Los Alamos, New Mexico, where Oppenheimer directed the wartime laboratory that built the atomic bomb", note: "The Pulitzer Prize-winning biography of J. Robert Oppenheimer, the physicist who led the effort to build the atomic bomb and later faced a security hearing over his politics. It is the main source for Christopher Nolan's film Oppenheimer.",
      page: "bookstore.html",
      src: "Penguin Random House, American Prometheus" }
  ]}
  ,{ id: "r13-02-black-rain", name: "Hiroshima, Japan", lng: 132.4519, lat: 34.3914, area: false, cc: "JP", cont: "Asia", reg: ["hiroshima", "japan"], books: [
    { title: "Black Rain", author: "Masuji Ibuse (translated by John Bester)", isbn: "9781568364179", cover: "atlas/cover-black-rain.jpg",
      setting: "Hiroshima, Japan, where the novel follows survivors of the atomic bombing", note: "A novel centered on a young woman caught in the radioactive \"black rain\" that fell after the bombing of Hiroshima, drawn from survivors' diaries and interviews.",
      page: "bookstore.html",
      src: "Kodansha USA, Black Rain" }
  ]}
  ,{ id: "r13-03-nagasaki", name: "Nagasaki, Japan", lng: 129.8736, lat: 32.7447, area: false, cc: "JP", cont: "Asia", reg: ["nagasaki", "japan"], books: [
    { title: "Nagasaki: The Last Witnesses", author: "M. G. Sheftall", isbn: "9780593472286", cover: "atlas/cover-nagasaki-the-last-witnesses.jpg",
      setting: "Nagasaki, Japan, site of the atomic bombing of August 9, 1945", note: "An account of the atomic bombing of Nagasaki and its aftermath, built on the author's interviews with hibakusha, the surviving witnesses.",
      page: "bookstore.html",
      src: "Penguin Random House, Nagasaki: The Last Witnesses" }
  ]}
  ,{ id: "r13-04-nuclear-war", name: "Diablo Canyon Power Plant, near Avila Beach, California", lng: -120.8561, lat: 35.2108, area: false, cc: "US", cont: "North America", reg: ["diablo canyon", "avila beach", "san luis obispo", "california"], books: [
    { title: "Nuclear War: A Scenario", author: "Annie Jacobsen", isbn: "9780593476116", cover: "atlas/cover-nuclear-war-a-scenario.jpg",
      setting: "Diablo Canyon Power Plant, California, the target of a second missile in the book's hypothetical scenario", note: "A minute-by-minute hypothetical scenario of how a nuclear exchange could escalate, based on interviews with military and civilian experts and on declassified planning documents, alongside the history of U.S. nuclear war planning.",
      page: "bookstore.html",
      src: "Penguin Random House, Nuclear War: A Scenario; English Wikipedia summary of the book (Diablo Canyon in the scenario)" }
  ]}
  ,{ id: "r13-05-command-and-control", name: "Damascus, Arkansas", lng: -92.397, lat: 35.414, area: false, cc: "US", cont: "North America", reg: ["damascus", "arkansas"], books: [
    { title: "Command and Control: Nuclear Weapons, the Damascus Accident, and the Illusion of Safety", author: "Eric Schlosser", isbn: "9780143125785", cover: "atlas/cover-command-and-control.jpg",
      setting: "Damascus, Arkansas, near the Titan II missile silo that exploded on September 18–19, 1980", note: "An account of the 1980 Titan II missile accident near Damascus, Arkansas, woven together with the wider history of how the United States has tried to keep its nuclear weapons from being stolen, used without authorization or detonated by accident.",
      page: "bookstore.html",
      src: "Penguin Random House, Command and Control" }
  ]}
  ,{ id: "r13-06-nuclear-folly", name: "Havana, Cuba", lng: -82.3589, lat: 23.1367, area: false, cc: "CU", cont: "North America", reg: ["havana", "cuba"], books: [
    { title: "Nuclear Folly: A History of the Cuban Missile Crisis", author: "Serhii Plokhy", isbn: "9781324035985", cover: "atlas/cover-nuclear-folly.jpg",
      setting: "Havana, Cuba, where Soviet nuclear missiles were placed in 1962", note: "A history of the Cuban missile crisis of October 1962, told from U.S., Soviet and Cuban perspectives and drawing on Soviet archives, including previously classified KGB documents.",
      page: "bookstore.html",
      src: "W. W. Norton, Nuclear Folly" }
  ]}
  ,{ id: "r13-07-eating-grass", name: "Islamabad, Pakistan", lng: 73.0639, lat: 33.6931, area: false, cc: "PK", cont: "Asia", reg: ["islamabad", "pakistan"], books: [
    { title: "Eating Grass: The Making of the Pakistani Bomb", author: "Feroz Hassan Khan", isbn: "9780804776011", cover: "atlas/cover-eating-grass.jpg",
      setting: "Islamabad, the capital of Pakistan, whose national nuclear weapons program the book traces", note: "A history of how and why Pakistan developed nuclear weapons, written by a retired Pakistani brigadier who worked on nuclear and conventional arms control policy.",
      page: "bookstore.html",
      src: "Stanford University Press, Eating Grass" }
  ]}
  ,{ id: "r13-08-atomic-steppe", name: "Semipalatinsk Test Site, Abai Region, Kazakhstan", lng: 77.7833, lat: 50.3833, area: false, cc: "KZ", cont: "Asia", reg: ["semipalatinsk", "polygon", "abai", "kazakhstan"], books: [
    { title: "Atomic Steppe: How Kazakhstan Gave Up the Bomb", author: "Togzhan Kassenova", isbn: "9781503632431", cover: "atlas/cover-atomic-steppe.jpg",
      setting: "The Semipalatinsk Test Site, the main Soviet nuclear test site in the Kazakh SSR", note: "The story of how Kazakhstan, which inherited the world's fourth-largest nuclear arsenal when the Soviet Union collapsed, chose to give it up, set against the legacy of Soviet nuclear testing on the Kazakh steppe.",
      page: "bookstore.html",
      src: "Stanford University Press, Atomic Steppe" }
  ]}
  ,{ id: "r13-09-china-builds-the-bomb", name: "Lop Nur, Xinjiang, China", lng: 90.5833, lat: 40.1667, area: false, cc: "CN", cont: "Asia", reg: ["lop nur", "xinjiang", "china"], books: [
    { title: "China Builds the Bomb", author: "John W. Lewis and Xue Litai", isbn: "9780804718417", cover: "atlas/cover-china-builds-the-bomb.jpg",
      setting: "Lop Nur, Xinjiang, where China tested its first atomic bomb on October 16, 1964", note: "A history of China's nuclear weapons program, from the 1955 decision to build an atomic bomb through its organization, uranium supply and bomb design, to the first test at Lop Nur in 1964.",
      page: "bookstore.html",
      src: "Stanford University Press, China Builds the Bomb (archived page); Publishers Weekly" }
  ]}
  ,{ id: "r13-10-nuclear-weapons-international-history", name: "Published in New Haven, Connecticut, by Yale University Press", heading: "Published in New Haven", sub: "Yale University Press", cardBy: "Yale University Press", published: true, lng: -72.925, lat: 41.3083, area: false, cc: "US", cont: "North America", reg: ["new haven", "connecticut", "yale"], books: [
    { title: "Nuclear Weapons: An International History", author: "David Holloway", isbn: "9780300229448", cover: "atlas/cover-nuclear-weapons-an-international-history.jpg",
      setting: "Published in New Haven, Connecticut, by Yale University Press", note: "A single-volume international history of nuclear weapons from their invention to the end of the Cold War, covering the U.S.-Soviet arms race, India and Pakistan, alliances, treaties and crises.",
      page: "bookstore.html",
      src: "Yale University Press, Nuclear Weapons: An International History; Arms Control Today, September 2026" }
  ]}
];

/* Reading routes. A route is an ordered list of place ids, drawn as a numbered path, with its own chip above the map.
   Deep link: atlas.html#<id>. Optional: eyebrow (banner kicker), order (replaces "oldest to newest" in the count line),
   color (path color), moody (tint the map, Gothic only), note (line under the stop list), isNew (shows the "New" tag on the chip), hidden (keeps a retired route in the file without showing it). The first route uses the #route-chip button in atlas.html.
   The first sentence of "blurb" is replaced by the live count ("8 stops, 8 books, west to east."). */
window.bsRoutes = [
  /* Weekly Reads route: only books that were Book & Shores Weekly Reads picks (index.html history) AND already have a sourced pin above.
     Every book at each stop is a Weekly Reads pick. Picks with no single stated setting stay off the map. */
  { id: "weekly-reads", name: "No. 01 · Weekly Reads", eyebrow: "A reading route · Weekly Reads, Nov 8", isNew: false, order: "west to east", color: "#1f4e79",
    note: "The Nov 8 Weekly Reads picks with a sourced setting, plus two Jonathan Lethem stops, his latest book and his Times essay from Boerum Hill, standing in for The Last Leaf, which doesn't center on one place. The Night Before is pinned at 64 East Seventh Street, the building one of its essays is about. Each popup cites its source.",
    blurb: "Six stops. The Nov 8 Weekly Reads picks and Jonathan Lethem, from the Bay Area to Paris.",
    stops: ["bay-area-lethem-tension", "ucla-westwood", "east-seventh-street", "boerum-hill-lethem-essay", "north-atlantic", "paris-image-of-her"] },
  /* B&S: Seoul to Tokyo route, Weekly Reads Nov 15 (local draft for AE packet; not live).
     Stops are empty until AE chooses optional pins. The chip can still deep-link; the note explains that this week's picks are on the list and off the map for now.
     Approved stub artwork is unchanged and lives outside this file. */
  { id: "seoul-tokyo", name: "No. 02 · Seoul to Tokyo", eyebrow: "A reading route · Weekly Reads, Nov 15", isNew: false, order: "west to east", color: "#8b1e3f",
    note: "Pins sit only where a publisher names the place. Dashed rings mark a city or region, not an address. Each popup cites its source.",
    blurb: "Three stops. The Nov 15 Weekly Reads picks, from Seoul to Tokyo and out to the Pacific.",
    stops: ["seoul-korean-music", "tokyo-seoul-to-tokyo", "pacific-energy-fields"],
    /* This week's picks with no single named place: listed under the route, not pinned. */
    alsoOn: [
      { title: "Love at Least", author: "Yukiko Motoya, tr. Kamil Spychalski", cover: "weekly-love-at-least.jpg", url: "book-love-at-least.html", page: "book-love-at-least.html", why: "Set in Japan; no city named." },
      { title: "Long Take", author: "Akira Kurosawa, tr. Anne McKnight", cover: "weekly-long-take.jpg", url: "book-long-take.html", page: "book-long-take.html", why: "A portrait of the director; no single place." },
      { title: "Fracture", author: "Ian Lynam", cover: "weekly-fracture.jpg", url: "book-fracture.html", page: "book-fracture.html", why: "Japanese graphic design, country-wide." },
      { title: "Sonic Footprints", author: "Louis Möckel, ed. (record + booklet)", cover: "weekly-sonic-footprints.jpg", url: "book-sonic-footprints.html", page: "book-sonic-footprints.html", why: "Sound along a supply chain; no place." }
    ],
    /* Route ticket stub (existing Tally forms; stubs are emailed by the B&S stub pipeline). */
    stub: { img: "route-stub-seoul-to-tokyo.jpg", alt: "Seoul to Tokyo route ticket stub: The Pacific, Energy Fields, with A. E. Goodson's illustration of two men kissing, one holding a read me. mug",
      signup: "https://tally.so/r/Z9Ed5o", finish: "https://tally.so/r/gbd5DO", routeLabel: "Weekly Reads" } },
  /* B&S: Six Strange Ones, Weekly Reads No. 6 (Nov 21): Japanese Literature. AE's go, Nov 23.
     Dec 19, 2026: Caring for a Corpse removed (AE asked on Dec 10). The five remaining books name no real place, so each stop is pinned at its press. */
  { id: "six-strange-ones", name: "No. 03 · Six Strange Ones", eyebrow: "A reading route · Weekly Reads No. 6, Nov 21", isNew: false, order: "in Weekly Reads order", color: "#0b5d6b",
    note: "None of these books names a real place, so each stop is pinned at its press. Each popup cites its source.",
    blurb: "Five stops. The Nov 21 Weekly Reads picks: Japanese Literature, each pinned at its press.",
    stops: ["sso-platonic-love", "marina-del-rey-tokyopop", "sso-cursed-thing", "sso-strange-maps", "sso-museum-of-silence"] },
  /* B&S: Tokyo by Ear: Kissa Kissa Route, Weekly Reads Dec 13. A night walk, dusk to dawn. Reuses the existing Tokyo city pin for After Dark; Jazz Kissa is already pinned on the Seoul to Tokyo route. */
  { id: "tokyo-by-ear", name: "No. 04 · Tokyo by Ear: Kissa Kissa Route", eyebrow: "A reading route · Weekly Reads, Dec 13", isNew: true, order: "dusk to dawn", color: "#2b2d6e",
    note: "Dashed rings mark a ward or neighborhood, not an address. Tokyo Jazz Joints shows up at three stops, one for each ward it names. The last stop is Tokyo's city pin, which also holds A Quiet Place. Each popup cites its source.",
    blurb: "Five stops. A night walk through Tokyo's listening rooms, from Shinjuku to dawn.",
    stops: ["tokyo-shinjuku", "tokyo-aoyama", "tokyo-setagaya", "tokyo-ota", "tokyo"],
    alsoSub: "Already on the map. Pinned in Tokyo on the Seoul to Tokyo route.",
    alsoOn: [
      { title: "Jazz Kissa: Japan's Greatest Listening Cafes", author: "Katsumasa Kusunose", cover: "weekly-jazz-kissa.jpg", url: "book-jazz-kissa.html", page: "book-jazz-kissa.html", why: "Listening cafes, starting in Tokyo. Read it first." }
    ] },
  /* Gothic October is retired for now (hidden: true): no chip, no route; its pins stay on the map. Remove "hidden" to bring it back. */
  { id: "gothic-october", hidden: true, name: "Gothic October", eyebrow: "A reading route · Halloween 2026", moody: true, color: "#4a0f22",
    note: "Public-domain classics show their first-edition covers. Where a book is set is cited in each popup.",
    blurb: "Seven stops, eight books, oldest to newest. Lock the door first.",
    stops: ["otranto", "geneva", "thornfield", "yorkshire", "london-gothic", "whitby", "kerry"] },
  { id: "national-book-awards-2026", name: "No. 05 · National Book Awards 2026", eyebrow: "Award route · winners announced Nov 18", order: "west to east", color: "#111111",
    note: "Three of the eleven finalists (Let the Poets Govern, Mother Tongue and Spawning Season) don't center on one place, so they are pinned at their presses rather than on this award route. Each popup cites its source.",
    blurb: "Nine stops. The 2026 National Book Award winners and finalists, from Bogotá to Galilee.",
    stops: ["bogota", "miami", "florida", "dakar", "sicily", "szonden-oder", "cairo", "gaza", "safad"] },
  { id: "booker-prize-2026", name: "No. 06 · Booker Prize 2026", eyebrow: "Award route · winner named Nov 9", order: "west to east", color: "#7a4f00",
    note: "Five of the six shortlisted novels. May We Feed the King isn't pinned because its medieval palace and kingdom aren't named. Each popup cites its source.",
    blurb: "Five stops. The shortlist, from Kingston to the Kent coast.",
    stops: ["kingston", "massachusetts", "hebrides", "london-black-bag", "kent"] }
  /* B&S: Exiled Authors: No Return Address. AE approved the 47-stop list Dec 17, 2026. Each stop is its own pin marking the place where the writer lived in exile;
     stops that share a city are offset slightly around it so each stop keeps its own number. Companion page: exiled-authors.html. */
  ,{ id: "exiled-authors", name: "No. 07 · Exiled Authors: No Return Address", eyebrow: "A reading route · Exiled authors", isNew: true, order: "in route order", color: "#7a1f2b",
    note: "Each pin marks the place where the writer lived in exile. Stops that share a city sit slightly apart so each keeps its number.",
    blurb: "47 stops. Writers who lived and wrote in exile, from Ovid on the Black Sea to Snowden in Moscow.",
    stops: ["exile-01-mexico-city", "exile-02-london", "exile-03-moscow", "exile-04-petropolis", "exile-05-paris", "exile-06-new-york", "exile-07-paris", "exile-08-portbou", "exile-09-paris", "exile-10-berkeley", "exile-11-santa-monica", "exile-12-berlin", "exile-13-new-york", "exile-14-mexico-city", "exile-15-mexico-city", "exile-16-paris", "exile-17-new-york", "exile-18-barcelona", "exile-19-beirut", "exile-20-irvine", "exile-21-paris", "exile-22-paris", "exile-23-chicago", "exile-24-constanta", "exile-25-ravenna", "exile-26-st-peter-port", "exile-27-alexandria", "exile-28-london", "exile-29-buenos-aires", "exile-30-san-diego", "exile-31-pacific-palisades", "exile-32-prague", "exile-33-stockholm", "exile-34-serowe", "exile-35-cape-town", "exile-36-pittsburgh", "exile-37-richmond", "exile-38-beirut", "exile-39-beirut", "exile-40-buru-island", "exile-41-london", "exile-42-davis", "exile-43-new-york", "exile-44-amsterdam", "exile-45-neuchatel", "exile-46-london", "exile-47-new-york"] }
  /* ---- Literary Atlas routes No. 08 to No. 10 (staged) ---- */
  ,{ id: "nyt-notable-2026", name: "No. 08 · NYT 100 Notable Books of 2026", eyebrow: "Literary Atlas route · No. 08", isNew: true, order: "in route order", color: "#2c3e50", note: "Ten picks from the New York Times 100 Notable Books of 2026, pinned to their real settings. Each popup cites its source.", blurb: "Ten stops. Ten picks from the New York Times 100 Notable Books of 2026, from Louisiana to Lahore.",
    stops: ["r08-01-complex", "r08-02-serpent", "r08-03-traveler", "r08-04-frenchmen", "r08-05-kin", "r08-06-good-people", "r08-07-it-will-come-back-to-you", "r08-08-london-falling", "r08-09-stay-alive-berlin", "r08-10-effingers"] }
  ,{ id: "la-times-book-prizes", name: "No. 09 · LA Times Book Review & Book Prize Standouts", eyebrow: "Literary Atlas route · No. 09", isNew: true, order: "in route order", color: "#b5651d", note: "Ten winners of the 2026 Los Angeles Times Book Prizes, pinned to their real settings. Each popup cites its source.", blurb: "Ten stops. Winners of the 2026 Los Angeles Times Book Prizes, from Trinidad to Tokyo.",
    stops: ["r09-01-palaver", "r09-02-playworld", "r09-03-ibis", "r09-04-strangers", "r09-05-life-drawing", "r09-06-there-is-no-place-for-us", "r09-07-born-in-flames", "r09-08-the-correspondent", "r09-09-el-dorado-drive", "r09-10-luminous"] }
  ,{ id: "independent-european-small-presses", name: "No. 10 · Independent European Small Presses", eyebrow: "Literary Atlas route · No. 10", isNew: true, order: "in route order", color: "#3b6b4a", note: "Ten books from independent European small presses, pinned to their settings or, where a book names no real place, to its press. Each popup cites its source.", blurb: "Ten stops. Ten books from independent European small presses, from Buenos Aires to Ljubljana.",
    stops: ["r10-01-chess-story", "r10-02-the-years", "r10-03-elena-knows", "r10-04-mussel-feast", "r10-05-tokyo-ueno-station", "r10-06-heart-lamp", "r10-07-the-employees", "r10-08-death-in-persia", "r10-09-standing-heavy", "r10-10-yugoslavia-my-fatherland"] }
  /* ---- Literary Atlas route No. 11 (AE chose the title Dec 20, 2026) ---- */
  ,{ id: "indian-yogis-and-the-yogic-tradition", name: "No. 11 · Indian Yogis & the Yogic Tradition", eyebrow: "Literary Atlas route · No. 11", isNew: true, order: "in route order", color: "#6a4c93", note: "Ten books on Indian yogis and the yogic tradition, pinned to places in the books or, where a book names no real place, to its press. Each popup cites its source.", blurb: "Ten stops. Ten books on Indian yogis and the yogic tradition, from Porbandar to Ladakh.",
    stops: ["r11-01-autobiography-of-a-yogi", "r11-02-jesus-lived-in-india", "r11-03-unknown-life-of-jesus-christ", "r11-04-gandhi-autobiography", "r11-05-adiyogi", "r11-06-purana-purusha", "r11-07-sri-babaji", "r11-08-upanishads", "r11-09-yoga-sutras", "r11-10-roots-of-yoga"] }
  /* ---- Literary Atlas route No. 12 (AE chose the title Dec 23, 2026) ---- */
  ,{ id: "war-in-the-age-of-ai", name: "No. 12 · War in the Age of AI: 2026 to Present", eyebrow: "Literary Atlas route · No. 12", isNew: true, order: "in route order", color: "#1f3a5f", note: "Ten books and five article stops on artificial intelligence and the wars of 2026 and after. Article stops link to the article. Each popup cites its source.", blurb: "Fifteen stops. Ten books and five articles on AI and war, from Veldhoven to Zaporizhzhia.",
    stops: ["r12-01-machine-and-the-microchip", "r12-02-deep-unlearning", "r12-03-global-order", "r12-04-robots-in-command", "r12-05-algorithms-of-war", "r12-06-requiem-for-gaza", "r12-07-when-we-see-you-again", "r12-08-land-of-tears-and-hope", "r12-09-never-say-war", "r12-10-war-is-interested-in-you", "r12-a1-costa-mesa", "r12-a2-beijing", "r12-a3-iran", "r12-a4-zaporizhzhia", "r12-a5-geneva"] }
  /* ---- Literary Atlas route No. 13 (AE chose "atomic age" for the title Dec 20, 2026) ---- */
  ,{ id: "nuclear-weapons-and-the-atomic-age", name: "No. 13 · Nuclear Weapons & the Atomic Age", eyebrow: "Literary Atlas route · No. 13", isNew: true, order: "in route order", color: "#2c3e50", note: "Ten books on nuclear weapons and the atomic age, pinned to places in the books or, where a book names no single place, to its press. Each popup cites its source.", blurb: "Ten stops. Ten books on nuclear weapons and the atomic age, from Los Alamos to Lop Nur.",
    stops: ["r13-01-american-prometheus", "r13-02-black-rain", "r13-03-nagasaki", "r13-04-nuclear-war", "r13-05-command-and-control", "r13-06-nuclear-folly", "r13-07-eating-grass", "r13-08-atomic-steppe", "r13-09-china-builds-the-bomb", "r13-10-nuclear-weapons-international-history"] }
];
