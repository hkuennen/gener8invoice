// Randomized, clearly fictitious sample data for demoing the app.
// All names, addresses and bank details are made up.

// Each business has its own line items, so an invoice always matches the biller's trade.
// Items: [description, min price, max price, max quantity]
// `tax` is the usual VAT rate in percent (most services/goods 19, food 7, medical 0).
const BUSINESSES = [
  {
    name: "Nordlicht Design Studio", street: "Hafenstraße 12", location: "20457 Hamburg", tax: "19",
    items: [
      ["Brand identity workshop", 900, 1800, 1],
      ["Logo design incl. 3 revisions", 400, 1200, 1],
      ["Business card design", 90, 250, 2],
      ["Web design consultation (hourly)", 80, 140, 12],
      ["Website mockups (per page)", 120, 280, 8],
      ["Illustration (per piece)", 150, 450, 6],
      ["Packaging design", 500, 1400, 2],
      ["Image editing (per image)", 8, 25, 60],
      ["Printing: flyers A5 (per 100)", 25, 60, 10],
      ["Stock photo license", 15, 80, 10]
    ]
  },
  {
    name: "Bergmann IT-Consulting", street: "Am Kanal 7", location: "10997 Berlin", tax: "19",
    items: [
      ["Frontend development (hourly)", 75, 120, 40],
      ["Backend API development (hourly)", 85, 130, 40],
      ["Code review and refactoring (hourly)", 80, 125, 20],
      ["Server maintenance (hourly)", 70, 110, 16],
      ["Hosting package (monthly)", 10, 30, 12],
      ["Domain registration (yearly)", 12, 25, 3],
      ["Software license (yearly)", 99, 499, 5],
      ["Security audit", 900, 2400, 1],
      ["Employee training: Git basics", 600, 1100, 2],
      ["Emergency support (hourly)", 110, 160, 6]
    ]
  },
  {
    name: "Holzwerkstatt Eichenhain", street: "Mühlenweg 21", location: "79098 Freiburg", tax: "19",
    items: [
      ["Oak shelf, custom made", 280, 650, 4],
      ["Dining table, solid beech", 900, 2400, 1],
      ["Fitted wardrobe, per running metre", 450, 800, 4],
      ["Kitchen worktop, oak, per m²", 220, 380, 5],
      ["Oak flooring, laid, per m²", 70, 120, 40],
      ["Wood stain and oil finish", 8, 20, 40],
      ["Hinges and fittings (set)", 12, 45, 12],
      ["Door frame repair", 80, 220, 4],
      ["Measuring on site", 40, 90, 1],
      ["Installation on site (hourly)", 45, 75, 16],
      ["Delivery and disposal", 45, 120, 2]
    ]
  },
  {
    name: "Elektro Brandt GmbH", street: "Gewerbering 5", location: "44137 Dortmund", tax: "19",
    items: [
      ["Electrician, journeyman (hourly)", 52, 68, 24],
      ["Electrician, apprentice (hourly)", 28, 38, 24],
      ["Call-out fee", 35, 65, 1],
      ["Distribution board replacement", 650, 1400, 1],
      ["Socket outlet, flush-mounted", 8, 18, 20],
      ["Light switch, flush-mounted", 7, 16, 20],
      ["LED downlight, installed", 22, 48, 16],
      ["Circuit breaker B16", 6, 14, 10],
      ["RCD protection switch", 45, 95, 4],
      ["Installation cable NYM-J 3x1.5, per m", 1.2, 2.4, 100],
      ["Installation cable NYM-J 5x2.5, per m", 2.8, 4.9, 60],
      ["Cable conduit, per m", 0.9, 2.1, 80],
      ["Junction box", 1.5, 4.5, 20],
      ["Smoke detector, installed", 18, 39, 8],
      ["Wallbox 11 kW, installed", 750, 1350, 1],
      ["EV charger commissioning", 120, 240, 1],
      ["Inspection and test report (VDE)", 90, 220, 1],
      ["Network socket CAT7", 14, 28, 10],
      ["Ceiling drilling and chasing (hourly)", 48, 62, 8],
      ["Fixing material, small parts", 15, 60, 3],
      ["Disposal of old installation", 25, 70, 2],
      ["Travel time (flat rate)", 30, 70, 5],
      ["Emergency service surcharge", 60, 120, 1],
      ["Smart thermostat, installed", 110, 210, 6]
    ]
  },
  {
    name: "Lindenhof Catering & Feinkost", street: "Lindenstraße 40", location: "90402 Nürnberg", tax: "7",
    items: [
      ["Buffet, cold, per person", 14, 28, 80],
      ["Buffet, warm, per person", 18, 36, 80],
      ["Finger food platter (20 pcs)", 38, 75, 10],
      ["Canapé selection (per 10)", 14, 26, 20],
      ["Soup of the day, per litre", 6, 12, 15],
      ["Sandwich platter (12 halves)", 28, 52, 8],
      ["Cake selection, per cake", 22, 42, 6],
      ["Coffee service, per person", 2.5, 4.5, 80],
      ["Fresh bread rolls (per 10)", 4, 7, 20],
      ["Cheese platter, regional", 30, 65, 4],
      ["Delivery within city limits", 15, 45, 1]
    ]
  },
  {
    name: "Papier & Co. Bürobedarf", street: "Industriestraße 61", location: "30159 Hannover", tax: "19",
    items: [
      ["Copy paper A4 80g, 500 sheets", 4.2, 5.9, 60],
      ["Copy paper A3 80g, 500 sheets", 8, 11.5, 20],
      ["Ballpoint pens, box of 50", 12, 24, 10],
      ["Highlighters, set of 6", 3.5, 6.9, 20],
      ["File folders A4, pack of 25", 14, 29, 12],
      ["Ring binders A4, 8 cm", 1.8, 3.4, 60],
      ["Sticky notes, pack of 12", 6, 11, 20],
      ["Stapler, heavy duty", 14, 32, 6],
      ["Staples 24/6, 5 boxes", 3, 6, 15],
      ["Laser toner, black", 55, 110, 6],
      ["Laser toner, colour set", 190, 340, 3],
      ["Desk organiser", 9, 24, 10],
      ["Whiteboard, 120 x 90 cm", 65, 130, 3],
      ["Whiteboard markers, set of 4", 5, 9, 20],
      ["Shipping envelopes C4, 100 pcs", 11, 20, 10],
      ["Packing tape, 6 rolls", 8, 15, 10],
      ["Document shredder", 120, 280, 2],
      ["Office chair, ergonomic", 160, 420, 8],
      ["Desk lamp, LED", 22, 55, 8],
      ["Cable organiser, set", 6, 14, 10],
      ["Coffee, 1 kg beans", 12, 19, 12],
      ["Printer labels, roll of 500", 7, 15, 15],
      ["Delivery and handling", 6, 25, 1]
    ]
  },
  {
    name: "Nord-Süd Transporte", street: "Speditionsweg 9", location: "22525 Hamburg", tax: "19",
    items: [
      ["Pallet transport Hamburg–Munich", 140, 260, 12],
      ["Pallet transport Hamburg–Cologne", 85, 160, 12],
      ["Express delivery, next day", 60, 140, 6],
      ["Van with driver (hourly)", 48, 70, 16],
      ["Removal helper (hourly)", 28, 38, 12],
      ["Loading and unloading", 40, 120, 4],
      ["Waiting time (per 30 min)", 18, 32, 6],
      ["Toll surcharge", 15, 60, 6],
      ["Fuel surcharge", 8, 22, 1],
      ["Packing material", 12, 55, 4],
      ["Transport insurance", 15, 70, 1]
    ]
  },
  {
    name: "Gartenbau Wiesengrund", street: "Feldstraße 29", location: "28195 Bremen", tax: "19",
    items: [
      ["Lawn mowing, per visit", 35, 90, 12],
      ["Hedge trimming (hourly)", 38, 52, 12],
      ["Tree pruning (hourly)", 45, 65, 10],
      ["Garden waste disposal", 25, 80, 3],
      ["Turf, per m²", 4.5, 8.5, 150],
      ["Topsoil, per m³", 28, 52, 12],
      ["Mulch, per m³", 32, 58, 8],
      ["Perennials, per plant", 3.5, 9, 40],
      ["Shrub, container 5 L", 14, 32, 15],
      ["Fruit tree, 150 cm", 35, 80, 4],
      ["Paving stones, per m²", 24, 55, 40],
      ["Terrace laying (hourly)", 42, 58, 24],
      ["Irrigation system, installed", 450, 1800, 1],
      ["Spring garden clean-up", 120, 320, 1]
    ]
  },
  {
    name: "Lichtblick Fotografie", street: "Schillerplatz 2", location: "70173 Stuttgart", tax: "19",
    items: [
      ["Portrait session (1 hour)", 120, 260, 2],
      ["Wedding photography (full day)", 1400, 2600, 1],
      ["Product photography (per product)", 18, 45, 40],
      ["Corporate event coverage (half day)", 450, 800, 2],
      ["Photo shoot (half day)", 450, 800, 2],
      ["Image editing (per image)", 8, 25, 60],
      ["Prints, 30 x 45 cm", 18, 35, 10],
      ["Photo album, hardcover", 90, 220, 2],
      ["Studio rental (hourly)", 35, 60, 6],
      ["Travel expenses (flat rate)", 50, 250, 1]
    ]
  },
  {
    name: "Kanzlei Weiß Buchhaltungsservice", street: "Kastanienallee 18", location: "40213 Düsseldorf", tax: "19",
    items: [
      ["Bookkeeping, monthly flat rate", 180, 480, 12],
      ["Payroll accounting (per employee)", 18, 32, 15],
      ["Annual financial statements", 600, 1800, 1],
      ["VAT return, quarterly", 90, 220, 4],
      ["Tax consultation (hourly)", 120, 190, 8],
      ["Business plan review", 300, 750, 1],
      ["Document scanning and archiving", 25, 90, 4],
      ["Workshop: Digital bookkeeping", 500, 1100, 1]
    ]
  },
  {
    name: "Sprachwerk Übersetzungen", street: "Brunnengasse 6", location: "55116 Mainz", tax: "19",
    items: [
      ["Translation EN-DE (per 100 words)", 12, 20, 30],
      ["Translation DE-EN (per 100 words)", 13, 22, 30],
      ["Proofreading (per page)", 8, 16, 25],
      ["Certified translation (per page)", 35, 65, 8],
      ["Copywriting (per page)", 60, 150, 10],
      ["Interpreting, consecutive (hourly)", 70, 110, 8],
      ["Rush surcharge", 40, 150, 1],
      ["Terminology glossary", 90, 240, 1]
    ]
  },
  {
    // Cosmetic services and retail are taxable, unlike medical treatment (next entry)
    name: "Zahnarztpraxis Perlweiß", street: "Marktplatz 14", location: "50667 Köln", tax: "19",
    items: [
      ["In-office teeth whitening", 280, 550, 1],
      ["Home whitening kit with custom trays", 180, 320, 1],
      ["Whitening gel refill syringe", 12, 28, 6],
      ["Cosmetic veneer, ceramic (per tooth)", 550, 950, 6],
      ["Cosmetic bonding (per tooth)", 90, 220, 4],
      ["Cosmetic contouring (per tooth)", 40, 90, 4],
      ["Tooth jewellery, applied", 40, 80, 2],
      ["Smile design consultation", 80, 180, 1],
      ["Digital smile preview (3D scan)", 90, 190, 1],
      ["Electric toothbrush", 45, 140, 3],
      ["Replacement brush heads, pack of 4", 12, 26, 4],
      ["Water flosser", 40, 95, 2],
      ["Interdental brushes, pack of 8", 3.5, 7.5, 6]
    ]
  },
  {
    // Medical treatment is VAT-exempt in Germany
    name: "Zahnarztpraxis Perlweiß", street: "Marktplatz 14", location: "50667 Köln", tax: "0",
    items: [
      ["Dental check-up", 25, 55, 1],
      ["X-ray, single tooth", 12, 28, 4],
      ["Panoramic X-ray", 40, 80, 1],
      ["Professional teeth cleaning", 80, 150, 1],
      ["Fluoride treatment", 12, 30, 1],
      ["Fissure sealing (per tooth)", 15, 35, 4],
      ["Local anaesthetic", 10, 22, 2],
      ["Composite filling (per tooth)", 60, 160, 3],
      ["Root canal treatment (per canal)", 120, 280, 3],
      ["Tooth extraction", 40, 130, 2],
      ["Ceramic crown", 550, 950, 2],
      ["Periodontal treatment (per quadrant)", 90, 200, 4],
      ["Night guard against grinding", 180, 380, 1]
    ]
  }
];

const RECIPIENTS = [
  { name: "Musterfirma GmbH", street: "Musterstraße 1", location: "60311 Frankfurt am Main" },
  { name: "Beispiel & Söhne KG", street: "Rosenweg 15", location: "04109 Leipzig" },
  { name: "Testhaus Logistik AG", street: "Industriering 88", location: "70173 Stuttgart" },
  { name: "Café Kaffeebohne", street: "Altstadtgasse 4", location: "01067 Dresden" },
  { name: "Hotel Seeblick", street: "Uferpromenade 3", location: "88131 Lindau" },
  { name: "Praxis Dr. Sommer", street: "Ärztehaus, Bahnhofstraße 22", location: "97070 Würzburg" },
  { name: "Autohaus Rheintal GmbH", street: "Rheinstraße 140", location: "76133 Karlsruhe" },
  { name: "Stadtwerke Beispielburg", street: "Rathausplatz 1", location: "37073 Göttingen" },
  { name: "Familie Schneider", street: "Birkenweg 8", location: "24103 Kiel" },
  { name: "Herr Thomas Keller", street: "Gartenstraße 56", location: "93047 Regensburg" },
  { name: "Frau Dr. Anna Lehmann", street: "Wilhelmstraße 17", location: "65183 Wiesbaden" },
  { name: "Grundschule Am Park", street: "Parkallee 10", location: "48143 Münster" },
  { name: "Bäckerei Morgenrot", street: "Dorfstraße 31", location: "99084 Erfurt" },
  { name: "Neumann Immobilien", street: "Königsallee 92", location: "40212 Düsseldorf" }
];

const BANKS = [
  { name: "Musterbank Hamburg", bic: "MUSTDEHHXXX" },
  { name: "Beispiel Sparkasse", bic: "BSPLDE33XXX" },
  { name: "Demo Volksbank eG", bic: "DEMODEFFXXX" },
  { name: "Testbank Nord", bic: "TESTDEHBXXX" }
];

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (list) => list[randomInt(0, list.length - 1)];
const round2 = (value) => Math.round(value * 100) / 100;

// Local date as YYYY-MM-DD, the format the date input and the PDF backend expect
const toIsoDate = (date) => {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

// German IBAN with a valid check digit (ISO 7064 mod 97-10)
const generateIban = () => {
  const bban = Array.from({ length: 18 }, () => randomInt(0, 9)).join("");
  // "DE" -> 13 14, followed by "00" as placeholder check digits
  const checkDigits = 98n - (BigInt(`${bban}131400`) % 97n);
  const raw = `DE${String(checkDigits).padStart(2, "0")}${bban}`;
  return raw.replace(/(.{4})/g, "$1 ").trim();
};

// Picks `count` distinct items from the catalog (capped at the catalog size)
const generatePositions = (catalog, count) => {
  const shuffled = [...catalog].sort(() => Math.random() - 0.5);

  return shuffled.slice(0, count).map(([item, minPrice, maxPrice, maxQty], idx) => {
    const qty = randomInt(1, maxQty);
    // Round to whole euros for larger prices, keep cents for small ones
    const rawPrice = minPrice + Math.random() * (maxPrice - minPrice);
    const price = maxPrice >= 100 ? Math.round(rawPrice) : round2(rawPrice);

    return { pos: idx + 1, qty, item, price, amount: round2(qty * price) };
  });
};

/**
 * Builds a randomized but realistic invoice.
 * The number of positions varies so that some invoices span several pages,
 * which shows off the pagination.
 *
 * @returns {{infos: Object, positions: Array, tax: string}}
 */
const generateSampleData = () => {
  const biller = pick(BUSINESSES);
  const recipient = pick(RECIPIENTS);
  const bank = pick(BANKS);
  const today = new Date();

  // Mostly short invoices; businesses with a large catalog sometimes get a long
  // one that needs a second page. Small catalogs never repeat items.
  const canBeLong = biller.items.length >= 20;
  const positionCount =
    canBeLong && Math.random() < 0.35
      ? randomInt(20, biller.items.length)
      : randomInt(3, Math.min(10, biller.items.length));

  const infos = {
    biller_name: biller.name,
    biller_street: biller.street,
    biller_location: biller.location,
    recipient_name: recipient.name,
    recipient_street: recipient.street,
    recipient_location: recipient.location,
    date: toIsoDate(today),
    inv_number: `RE-${today.getFullYear()}-${String(randomInt(1, 999)).padStart(4, "0")}`,
    po_number: Math.random() < 0.5 ? `PO-${randomInt(10000, 99999)}` : "",
    acc_holder: biller.name,
    bank_name: bank.name,
    iban: generateIban(),
    bic: bank.bic
  };

  return {
    infos,
    positions: generatePositions(biller.items, positionCount),
    tax: biller.tax
  };
};

export default generateSampleData;
