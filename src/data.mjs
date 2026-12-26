export const SERVICES = [
  {
    id: 'commercial-haulage', icon: 'truck', name: 'Commercial Haulage',
    card: 'Commercial goods moved between factories, warehouses, distributors and business locations.',
    intro: 'Point-to-point movement of business goods in enclosed box trucks. You tell us what is moving, from where and by when; we assess the route and quote for the right truck.',
    suits: ['Finished goods leaving a plant or depot', 'Palletised or cartoned stock', 'Multi-drop business deliveries on an agreed route'],
    need: 'Pickup and delivery addresses, cargo type, weight and preferred date.',
  },
  {
    id: 'contract-transportation', icon: 'contract', name: 'Contract Transportation',
    card: 'Recurring transport arrangements for businesses that need dependable vehicle capacity.',
    intro: 'If you move goods every week, arranging a truck each time costs your team hours. Under a contract we agree the routes, days, truck size and rates up front, and schedule around them.',
    suits: ['Weekly or monthly distribution runs', 'Vendor arrangements managed by procurement', 'Fixed routes with predictable volumes'],
    need: 'Routes, frequency, typical load per trip and expected contract period.',
  },
  {
    id: 'fmcg-distribution', icon: 'cart', name: 'FMCG Distribution',
    card: 'Packaged consumer goods delivered to warehouses, wholesalers, distributors and retail outlets.',
    intro: 'Cartons and packs need to stay dry, stacked and accounted for between the depot and the customer. Our box bodies keep packaged goods enclosed on the road.',
    suits: ['Depot to distributor or wholesaler', 'Store and supermarket restocking', 'Packaged food, drinks and household products that do not need refrigeration'],
    need: 'Product type, carton count, delivery points and any receiving-hour limits.',
  },
  {
    id: 'factory-warehouse-transfers', icon: 'transfer', name: 'Factory & Warehouse Transfers',
    card: 'Stock moved between production facilities, storage locations and distribution points.',
    intro: 'When finished stock builds up on the factory floor, production slows. We run transfers between plants, warehouses and distribution points, as single trips or a regular shuttle.',
    suits: ['Factory to warehouse', 'Warehouse to distributor', 'Stock rebalancing between depots'],
    need: 'Site addresses, gate or loading-bay requirements, and volume per day or week.',
  },
  {
    id: 'dedicated-truck-hire', icon: 'calendar', name: 'Dedicated Truck Hire',
    card: 'A 5-tonne or 10-tonne truck on a scheduled or dedicated basis, on agreed terms.',
    intro: 'Hire a 5-tonne or 10-tonne box truck for a day, a project or a longer period. Routes, operating hours and terms are agreed before the vehicle is assigned, subject to availability.',
    suits: ['Seasonal or promotional peaks', 'Cover while your own truck is off the road', 'Projects needing one truck for several days'],
    need: 'Truck size, hire period, operating hours and the areas it will cover.',
  },
  {
    id: 'logistics-fleet-support', icon: 'support', name: 'Logistics & Fleet Support',
    card: 'Additional truck capacity for logistics companies and businesses with their own fleets.',
    intro: 'Logistics operators can subcontract overflow loads or whole routes to us. We also help businesses coordinate pickup times, drop sequences and communication with receivers.',
    suits: ['Overflow loads at peak periods', 'Subcontracted routes in Lagos and Ogun', 'Delivery scheduling and coordination'],
    need: 'Lanes, expected trips, cargo type and your subcontracting requirements.',
  },
];

export const INDUSTRIES = [
  {
    icon: 'cart', name: 'FMCG & Packaged Food', short: 'FMCG companies',
    problem: 'Fast-moving products leave little slack. A late truck means an empty shelf, and wet or crushed cartons mean returns.',
    help: 'Enclosed box bodies for cartoned goods, with scheduled runs from depots to distributors, wholesalers and stores. We do not offer refrigerated transport.',
    service: 'fmcg-distribution',
  },
  {
    icon: 'factory', name: 'Manufacturing', short: 'Manufacturers',
    problem: 'Output has to clear the factory floor on time, and packaging or inputs have to arrive before the line needs them.',
    help: 'Transfers from factory to warehouse and on to distributors, planned around your production and dispatch times.',
    service: 'factory-warehouse-transfers',
  },
  {
    icon: 'boxes', name: 'Wholesale Distribution', short: 'Wholesale distributors',
    problem: 'Order sizes change from week to week, so one fixed truck is often too big or too small for the day’s load.',
    help: 'A choice of 5-tonne and 10-tonne trucks, matched to the order and the access at each customer’s premises.',
    service: 'commercial-haulage',
  },
  {
    icon: 'store', name: 'Retail & Supermarket Supply', short: 'Retail and supermarket chains',
    problem: 'Stores have limited back-room space and set receiving hours, and several branches may need stock on the same day.',
    help: 'Multi-drop deliveries on an agreed sequence, timed to each branch’s receiving window where the route allows.',
    service: 'fmcg-distribution',
  },
  {
    icon: 'tools', name: 'Packaging & Industrial Supplies', short: 'Industrial and commercial suppliers',
    problem: 'Packaging materials take up a lot of space for their weight and are easily spoiled by rain.',
    help: 'Covered transport for cartons, containers, films and similar supplies. Tell us the volume as well as the weight so we can assign the right truck.',
    service: 'commercial-haulage',
  },
  {
    icon: 'warehouse', name: 'Warehousing & Distribution', short: 'Warehousing and distribution businesses',
    problem: 'Dispatch volumes rise and fall, and owning enough trucks for the busiest week leaves vehicles idle the rest of the month.',
    help: 'Extra truck capacity for busy periods, or a standing arrangement for regular outbound routes.',
    service: 'logistics-fleet-support',
  },
  {
    icon: 'contract', name: 'Commercial Suppliers & Importers',
    problem: 'Goods that have reached a warehouse in Nigeria still need to get to the buyer, often on a purchase-order deadline.',
    help: 'Domestic delivery of packaged goods from your store or warehouse to the customer. Customs clearance and international freight are outside our service.',
    service: 'contract-transportation',
  },
];

// Photo-to-capacity pairing is awaiting owner confirmation: see docs/OWNER-CHECKLIST.md.
export const TRUCKS = [
  { tonnes: 5, img: 'truck-white', w: 720, h: 900, widths: [360, 720], alt: 'White Mercedes truck with enclosed box body parked inside a warehouse' },
  { tonnes: 5, img: 'truck-white-green', w: 720, h: 900, widths: [360, 720], alt: 'White Mercedes truck with enclosed box body and a green side stripe' },
  { tonnes: 5, img: 'truck-red', w: 487, h: 609, widths: [360, 487], alt: 'Cab of a red Mercedes truck with an enclosed body behind it' },
  { tonnes: 10, img: 'truck-volvo-side', w: 1080, h: 570, widths: [480, 760, 1080], alt: 'Side view of a Volvo truck with a long enclosed metal box body' },
];
