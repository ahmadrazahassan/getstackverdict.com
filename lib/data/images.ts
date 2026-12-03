import type { ImageAsset } from "@/lib/types";

// Photos hotlinked from Unsplash (Unsplash License, credited per their API guidelines).
// Replace with brand photography from docs/02_IMAGE_PROMPTS.md when ready.
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`;
const credit = (handle: string) => `https://unsplash.com/@${handle}?utm_source=getstackverdict&utm_medium=referral`;

export const images = {
  heroLaptop: {
    src: u("photo-1560372326-6db12716ff43"),
    alt: "Finance professional working on a laptop in a bright office",
    credit: "Jae Park",
    creditUrl: credit("jaehunpark"),
  },
  ownerDesk: {
    src: u("photo-1623177623389-0b003998c5d3"),
    alt: "Business owner reviewing paperwork at a desk",
    credit: "ergonofis",
    creditUrl: credit("ergonofis"),
  },
  twoColleagues: {
    src: u("photo-1642522029691-029b5a432954"),
    alt: "Two colleagues reviewing documents together at a white table",
    credit: "Carrie Allen",
    creditUrl: credit("carrieallenllc"),
  },
  smallTeam: {
    src: u("photo-1668092548064-730e05fd0324"),
    alt: "A small team working together at a shared table",
    credit: "sarah b",
    creditUrl: credit("sixthcitysarah"),
  },
  financeMeeting: {
    src: u("photo-1758518730037-a16581a040e8"),
    alt: "Finance team discussing reports around a meeting table",
    credit: "Vitaly Gariev",
    creditUrl: credit("silverkblack"),
  },
  standingDesk: {
    src: u("photo-1637580687569-422719b35f7f"),
    alt: "Professional working at a standing desk with a laptop",
    credit: "Standsome Worklifestyle",
    creditUrl: credit("standsome"),
  },
  constructionWindow: {
    src: u("photo-1692468459846-f552bac850d2"),
    alt: "Construction site seen through an office window",
    credit: "Georg Eiermann",
    creditUrl: credit("georgeiermann"),
  },
  siteTrailers: {
    src: u("photo-1758979658225-c833408a2e0b"),
    alt: "Site office trailers and building materials on a construction site",
    credit: "Roman Kravtsov",
    creditUrl: credit("r_kravtsov"),
  },
  documentsTable: {
    src: u("photo-1630487656049-6db93a53a7e9"),
    alt: "Four people reviewing documents at a wooden table",
    credit: "Andreea Avramescu",
    creditUrl: credit("minakko"),
  },
  reportCharts: {
    src: u("photo-1785140629289-907350b7e3bb"),
    alt: "Hands reviewing charts in a printed financial report",
    credit: "Invest Europe",
    creditUrl: credit("invest_europe"),
  },
  tabletFinance: {
    src: u("photo-1628348068343-c6a848d2b6dd"),
    alt: "Finance professional in a suit reviewing data on a tablet",
    credit: "Towfiqu barbhuiya",
    creditUrl: credit("towfiqu999999"),
  },
  calculatorPaper: {
    src: u("photo-1554224155-6726b3ff858f"),
    alt: "Person reviewing a printed invoice with a pen and calculator",
    credit: "Kelly Sikkema",
    creditUrl: credit("kellysikkema"),
  },
  paperLaptop: {
    src: u("photo-1711097383282-28097ae16b1d"),
    alt: "Accountant holding a financial report over a laptop",
    credit: "Jakub Żerdzicki",
    creditUrl: credit("jakubzerdzicki"),
  },
  laptopTable: {
    src: u("photo-1664575602276-acd073f104c1"),
    alt: "Professional working on a laptop at a bright table",
    credit: "Microsoft 365",
    creditUrl: credit("microsoft365"),
  },
  constructionTablet: {
    src: u("photo-1778074762022-c33cc42f79ae"),
    alt: "Two construction workers reviewing plans on a tablet at a job site",
    credit: "alan boyce",
    creditUrl: credit("abcpac"),
  },
  volunteers: {
    src: u("photo-1560220604-1985ebfe28b1"),
    alt: "Nonprofit volunteers in matching shirts at a community event",
    credit: "Rashpal Singh",
    creditUrl: credit("rashpalsingh"),
  },
  warehouseAisle: {
    src: u("photo-1664382953403-fc1ac77073a0"),
    alt: "Two colleagues walking through a warehouse aisle with a clipboard",
    credit: "Centre for Ageing Better",
    creditUrl: credit("ageing_better"),
  },
  whiteboardPlanning: {
    src: u("photo-1532622785990-d2c36a76f5a6"),
    alt: "Two colleagues mapping a project plan on a whiteboard",
    credit: "Kaleidico",
    creditUrl: credit("kaleidico"),
  },
  ceoPlanning: {
    src: u("photo-1590402494610-2c378a9114c6"),
    alt: "Executive planning the quarter on a whiteboard with the team",
    credit: "airfocus",
    creditUrl: credit("airfocus"),
  },
  saasTeam: {
    src: u("photo-1630673559640-000a51b4dd28"),
    alt: "Software company team working together at a table with laptops",
    credit: "airfocus",
    creditUrl: credit("airfocus"),
  },
} satisfies Record<string, ImageAsset>;
