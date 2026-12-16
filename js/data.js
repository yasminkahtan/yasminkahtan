/* Project data — edit text here, the site rebuilds itself from this file. */
const PROJECTS = [
  {
    id: "souvenir",
    title: "Souvenir",
    subtitle: "Chichén Itzá Coasters",
    year: "2026",
    course: "Design Studio II · BID",
    role: "Concept, modelling, prototyping",
    place: "Mexico",
    tutors: "Elizabet Gutiérrez Zarzoso, Miguel Leiro, Héctor Serrano",
    desc: "A souvenir coaster set inspired by Chichén Itzá, reflecting the culture and architecture of Mexico. The beige pyramid structure contrasts with the colourful coasters stored inside, each carrying papel picado patterns drawn from the decorations used at Mexican festivals and celebrations — a lively, traditional feel folded into a small object.",
    cover: "assets/souvenir/01.jpg", span: "s7", ratio: "r32",
    images: [
      "assets/souvenir/01.jpg","assets/souvenir/03.jpg","assets/souvenir/02.jpg",
      "assets/souvenir/hero.jpg","assets/souvenir/04.jpg","assets/souvenir/05.jpg",
      "assets/souvenir/06.jpg","assets/souvenir/07.jpg",
      "assets/souvenir/proc-001.jpg","assets/souvenir/proc-010.jpg",
      "assets/souvenir/proc-018.jpg","assets/souvenir/proc-020.jpg"
    ]
  },
  {
    id: "crestas",
    title: "Crestas",
    subtitle: "CM Plastik centrepiece",
    year: "2026",
    course: "Design Studio II · BID",
    role: "Collaborative project",
    place: "Black CM Plastik & pine",
    desc: "Inspired by plastic-cutting experiments, we found an opportunity to turn linear ridges into a dynamic sliding system. The interlocking elements were reimagined as a circular mechanism, creating a centrepiece box. Every part fits together like a puzzle — no glue, no screws — so it can be taken apart, reused, and made with a conscience about material.",
    cover: "assets/crestas/01.jpg", span: "s5", ratio: "r11",
    images: ["assets/crestas/01.jpg","assets/crestas/02.jpg","assets/crestas/03.jpg","assets/crestas/04.jpg","assets/expo/03.jpg"]
  },
  {
    id: "vase",
    title: "Vase Within a Vase",
    subtitle: "Ceramics",
    year: "2026",
    course: "Design Studio II · BID",
    role: "Ceramics, form study",
    place: "Stoneware",
    desc: "A vase within a vase — a piece about hidden identity and vulnerability. The outer form presents a composed façade, while inside a smaller figure curls inward, revealing insecurity and self-protection. It sits on the tension between how we appear to others and who we are beneath the surface.",
    cover: "assets/vase/03.jpg", span: "s4", ratio: "r45",
    images: ["assets/vase/01.jpg","assets/vase/03.jpg","assets/vase/02.jpg","assets/vase/04.jpg"]
  },
  {
    id: "regeneration",
    title: "Regeneration Maxxing",
    subtitle: "Carbon capture as landscape",
    year: "2026",
    course: "Design Studio III",
    role: "Research, system & form — with Sara Galindo and Jennifer Ruiz",
    place: "Chubut, Patagonia",
    desc: "A speculative proposal to capture carbon where the damage was done. The project sets a field of capture towers across burned Patagonian land in Chubut — eighty towers over roughly 1.2 km², each one holding 3,379 tonnes of CO₂ a year, 273,777 tonnes in total, close to 43% of the province's 2025 emissions. The towers are not only machines: aerial and land planting turns each structure into a scaffold for forest, so the tower becomes an ecosystem and, in its afterlife, the regenerated forest itself.",
    cover: "assets/regeneration/11.jpg", span: "s8", ratio: "r169",
    gallerySpans: ["g-12","g-6","g-6","g-6","g-6","g-6","g-6","g-6","g-6","g-6","g-6","g-6"],
    images: ["assets/regeneration/11.jpg","assets/regeneration/01.jpg","assets/regeneration/04.jpg","assets/regeneration/03.jpg","assets/regeneration/05.jpg","assets/regeneration/06.jpg","assets/regeneration/07.jpg","assets/regeneration/08.jpg","assets/regeneration/09.jpg","assets/regeneration/10.jpg","assets/regeneration/12.jpg","assets/regeneration/02.jpg"]
  },
  {
    id: "contrego",
    title: "By Contrego",
    subtitle: "Brand identity",
    year: "2025",
    course: "Branding",
    role: "Identity, pattern, print",
    place: "Full system",
    desc: "A complete identity built on a single cut-paper motif that multiplies into pattern. The mark reads in mirror, the palette runs indigo, rose, jade and cream, and the system carries across stickers, hang tags, printed cards and garment labels.",
    cover: "assets/contrego/sticker01.jpg", span: "s4", ratio: "r11",
    images: ["assets/contrego/sticker01.jpg","assets/contrego/sticker02.jpg","assets/contrego/sticker03.jpg","assets/contrego/sticker04.jpg","assets/contrego/sticker05.jpg","assets/contrego/card1-001.jpg","assets/contrego/card2-001.jpg","assets/contrego/card3-001.jpg"]
  },
  {
    id: "arttoy",
    title: "Art Toy",
    subtitle: "Character & packaging",
    year: "2025",
    course: "Design Studio",
    role: "Character, packaging, photography",
    place: "Collectible set",
    desc: "A collectible figure set with its own retail packaging — striped boxes with die-cut windows, a carry handle, and hang tags. The characters are built as a family: same body language, different attitude, so the set reads as one shelf object and three personalities.",
    cover: "assets/arttoy/01.jpg", span: "s8", ratio: "r32",
    images: ["assets/arttoy/01.jpg","assets/arttoy/02.jpg","assets/arttoy/03.jpg","assets/arttoy/04.jpg","assets/arttoy/05.jpg","assets/arttoy/06.jpg"]
  },
  {
    id: "headpiece",
    title: "Headpiece",
    subtitle: "Woven object",
    year: "2025",
    course: "Materials",
    role: "Weaving, structure",
    place: "Yarn & timber",
    desc: "A wearable woven over a timber frame. The structure holds a long tapering tail that falls past the shoulder, and the weave tightens and loosens across the length so the object changes weight and light as it moves.",
    cover: "assets/headpiece/01.jpg", span: "s6", ratio: "r32",
    images: ["assets/headpiece/01.jpg","assets/headpiece/03.jpg","assets/headpiece/02.jpg","assets/headpiece/04.jpg","assets/headpiece/05.jpg","assets/headpiece/06.jpg"]
  },
  {
    id: "memory",
    title: "Memory Ground",
    subtitle: "Ritual object",
    year: "2024",
    course: "Intro to Design Studio",
    role: "Object & booklet — with Omar & Kyani",
    place: "Copper & timber",
    desc: "A ritual piece: copper tubes of differing heights set into a cut timber round, each holding a candle. Lit together they make a small landscape of flame — a ground for remembering. The project was documented as a booklet alongside the object.",
    cover: "assets/memory/03.jpg", span: "s6", ratio: "r45",
    images: ["assets/memory/03.jpg","assets/memory/02.jpg","assets/memory/04.jpg","assets/memory/01.jpg","assets/memory/b-003.jpg","assets/memory/b-007.jpg"]
  }
];
