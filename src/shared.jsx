// Shared tokens, data, and components for all three directions.
// Menu data sourced from Ana's Burger on Lieferando (April 2026).

window.BRAND = {
  night: '#0E0B08',
  amber: '#F59E0B',
  amberDeep: '#D97706',
  cream: '#F5E6D3',
  wheat: '#C4B5A3',
  ink: '#1a1512',
  paper: '#FAF6EF',
  line: 'rgba(14,11,8,0.12)',
  lineSoft: 'rgba(14,11,8,0.06)',
  muted: 'rgba(14,11,8,0.55)',
};

// Real Lieferando photos for Ana's Burger (Cloudinary CDN).
const LIE = (id) =>
  `https://just-eat-prod-eu-res.cloudinary.com/image/upload/c_fill,w_900/f_auto/q_auto/v1/de/dishes/13019581/${id}`;

window.PHOTOS = {
  heroA: window.__resources['heroA'],
  heroB: window.__resources['heroB'],
  heroC: window.__resources['heroC'],
  heroD: window.__resources['heroD'],
  grill: window.__resources['grill'],
  street: window.__resources['street'],
  hands: window.__resources['hands'],
  table: window.__resources['table'],
  smashBacon: window.__resources['smashBacon'],
  smashClassic: window.__resources['smashClassic'],
  smashJalapeno: window.__resources['smashJalapeno'],
  curry: window.__resources['curry'],
  currydouble: window.__resources['currydouble'],
  hotdog: window.__resources['hotdog'],
  falafel: window.__resources['falafel'],
  tiramisu: window.__resources['tiramisu'],
  fries: window.__resources['fries'],
  sweetfries: window.__resources['sweetfries'],
  wings: window.__resources['wings'],
  nuggets: window.__resources['nuggets'],

};

// Lieferando notation: "ab" = "from", "—" = price not listed
window.MENU = {
  smash: {
    title: 'Smash Burger',
    subtitle: 'Dünn auf der heißen Platte gepresst, schwarz gerostet bis in die Kante.',
    items: [
      {
        name: 'Classic Cheese',
        de: 'Smash-Patty, Cheddar, Salat, Tomate, Zwiebel, Ana-Sauce.',
        price: '—',
        tag: 'Signature',
        photo: 'smashClassic',
      },
      {
        name: 'Bacon & Avocado',
        de: 'Smash-Patty, Bacon, Avocado, Cheddar, Brioche.',
        price: '—',
        tag: 'Hot',
        photo: 'smashBacon',
      },
      {
        name: 'Spicy Jalapeño',
        de: 'Smash-Patty, Pepper Jack, Jalapeño, Chipotle-Mayo.',
        price: '—',
        tag: 'Hot',
        photo: 'smashJalapeno',
      },
    ],
  },

  // Section 1 of side menu — beef burgers (the bulk of the carte)
  classics: {
    title: 'Beef Burger',
    subtitle: 'Klassiker, vom Hamburger bis zum Triple Monster.',
    items: [
      { name: 'Hamburger',                 de: 'Rind-Patty, Salat, Tomate, Zwiebel.',          price: 'ab 10,90' },
      { name: 'Cheeseburger',              de: 'Rind-Patty, Cheddar, Salat, Tomate, Zwiebel.', price: 'ab 10,90' },
      { name: 'Barbecue Bacon Burger',     de: 'Bacon, Cheddar, BBQ-Sauce, Röstzwiebel.',      price: 'ab 11,90' },
      { name: 'Greek Burger',              de: 'Feta, Tomate, Oliven-Tapenade.',                price: 'ab 11,90' },
      { name: 'Röstzwiebel Bacon Burger',  de: 'Bacon, Cheddar, knusprige Röstzwiebeln.',       price: 'ab 11,90' },
      { name: 'Chapter Burger',            de: 'Hausspezial · Cheddar, Krautsalat, Senf-Mayo.', price: 'ab 11,90' },
      { name: 'Fa-Mu Burger',              de: 'Doppel-Patty, Pilze, geräucherter Käse.',       price: 'ab 12,40' },
      { name: 'German Burger',             de: 'Bratkartoffeln, Senf, Essiggurke, Bacon.',      price: 'ab 11,90' },
      { name: 'Avocado Burger',            de: 'Avocado, Cheddar, Salat, Joghurt-Sauce.',       price: '11,90' },
      { name: 'Triple Monster Burger',     de: 'Drei Patties, dreifach Cheddar, BBQ.',          price: '16,90' },
    ],
  },

  // Section 2 — chicken / veggie burgers
  beilagen: {
    title: 'Chicken & Veggie',
    subtitle: 'Die Alternative zum Rind — knusprig oder grün.',
    items: [
      { name: 'Crunchy Chicken Burger',         de: 'Buttermilch-Hähnchen, Salat, Joghurt-Sauce.', price: 'ab 10,90' },
      { name: 'Barbecue Crunchy Cheese Burger', de: 'Hähnchen, Cheddar, BBQ-Sauce, Röstzwiebel.',  price: 'ab 10,90' },
      { name: 'Hot-Crunchy Cheese Burger',      de: 'Hähnchen, Pepper Jack, Jalapeño, Chili-Mayo.', price: 'ab 10,90' },
      { name: 'Chicken Nugget Burger',          de: 'Drei Nuggets, Cheddar, Honey-Mustard.',        price: 'ab 10,90' },
      { name: 'Veggie Mediterran Burger',       de: 'Falafel-Patty, Hummus, Salat, gegrilltes Gemüse.', price: 'ab 10,90' },
      { name: 'Chicken Spezial',                de: 'Wechselnde Hähnchen-Kreation des Hauses.',     price: '—' },
    ],
  },

  // Section 3 — finger food, hot dogs & dessert
  andere: {
    title: 'Finger Food & Sides',
    subtitle: 'Pommes, Wings, Currywurst, Hot Dog — und ein Tiramisu zum Schluss.',
    items: [
      { name: 'Pommes Frites',          de: 'Klassisch, mit Flockensalz.',                  price: '5,30',  photo: 'fries' },
      { name: 'Süßkartoffel-Pommes',    de: 'Mit Honig-Senf-Dip.',                          price: '7,00',  photo: 'sweetfries' },
      { name: 'Hot Chicken Wings',      de: '6 Stück · scharf, mit Blue-Cheese-Dip.',       price: '8,50',  photo: 'wings' },
      { name: 'Chicken Nuggets',        de: '8 Stück · mit BBQ oder Honey-Mustard.',        price: '8,50',  photo: 'nuggets' },
      { name: 'Chili Cheese Nuggets',   de: 'Knusprige Käsetaschen mit Jalapeño.',          price: '8,50' },
      { name: 'Mozzarella Sticks',      de: '6 Stück · mit Marinara-Dip.',                  price: '8,50' },
      { name: 'Onion Rings',            de: 'In Bierteig, mit Knoblauch-Mayo.',             price: '8,50' },
      { name: 'Falafel Avocado Pommes', de: 'Pommes mit Falafel-Bröseln und Avocado-Dip.',  price: '—',    photo: 'falafel' },
      { name: 'Rinder Currywurst',      de: 'Hausgemachte Sauce, mild oder scharf.',         price: '8,50',  photo: 'curry' },
      { name: 'Rinder Currywurst (Double)', de: 'Zwei Würste, doppelt Sauce, Brötchen.',     price: '10,90', photo: 'currydouble' },
      { name: 'Hot Dog',                de: 'Röstzwiebel, Senf, Essiggurke.',                price: '—',    photo: 'hotdog' },
      { name: 'Tiramisu',               de: 'Hausgemacht, klassisch italienisch.',           price: '—',    photo: 'tiramisu' },
    ],
  },

  // Salate as a top-level group (used by directions A & C; B currently uses 3 of the above)
  salads: {
    title: 'Salate',
    subtitle: 'Frisch, knackig, nicht entschuldigend.',
    items: [
      { name: 'Basic Salat',         de: 'Römer, Tomate, Gurke, Zitronen-Dressing.',       price: '7,50' },
      { name: 'Griechischer Salat',  de: 'Feta, Oliven, Paprika, Rotweinessig.',           price: '8,90' },
      { name: 'Caesar Salat',        de: 'Römer, Croutons, Parmesan, Anchovis-Dressing.',  price: '7,90' },
      { name: 'Hot Chicken Salat',   de: 'Buttermilch-Hähnchen, Avocado, Honey-Mustard.',  price: '9,90' },
    ],
  },

  drinks: {
    title: 'Getränke',
    subtitle: 'Alkoholfrei. Mehrweg, wo möglich.',
    items: [
      { name: 'Coca-Cola 0,33l (Mehrweg)',       price: 'ab 2,50' },
      { name: 'Coca-Cola Light (Mehrweg)',       price: 'ab 2,50' },
      { name: 'Cola Zero (Mehrweg)',             price: 'ab 2,50' },
      { name: 'Fanta Orange (Mehrweg)',          price: 'ab 2,50' },
      { name: 'Sprite (Mehrweg)',                price: 'ab 2,50' },
      { name: 'Stilles Wasser 0,5l (Mehrweg)',   price: '3,00' },
      { name: 'Sprudelwasser 0,5l (Mehrweg)',    price: '3,50' },
      { name: 'Red Bull 0,33l (Mehrweg)',        price: '3,00' },
      { name: 'Bionade 0,33l (Mehrweg)',         price: '3,50' },
      { name: 'Monster Energy 0,5l',             price: '3,00' },
      { name: 'Paulaner Spezi 0,33l (Mehrweg)',  price: '3,50' },
      { name: 'Eistee 0,33l (Mehrweg)',          price: '3,00' },
      { name: 'Alkoholfreies Bier 0,33l',        price: '3,50' },
      { name: 'Ayran 0,33l (Einweg)',            price: '—' },
    ],
  },
};

window.PRESS = [
  { source: 'Echo Darmstadt', date: 'Feb 2026', quote: 'Eine der präzisesten Smash-Patties, die wir dieses Jahr in Südhessen hatten.', author: 'L. Keller' },
  { source: 'Darmstädter Tagblatt', date: 'Jan 2026', quote: 'Zwischen Luisenplatz und Mathildenhöhe ist in der Heinrichstraße still ein Liebling entstanden.', author: 'M. Weiss' },
  { source: 'P Magazin', date: 'März 2026', quote: 'Halal-Smash-Burger, der nicht entschuldigend, sondern selbstbewusst gebaut ist.', author: 'N. Arslan' },
  { source: 'Lieferando-Gäste', date: 'laufend', quote: '4,5 Sterne bei 17 Bewertungen — eine stille, aber stabile Fanbase.', author: '17 Bewertungen' },
];

window.LOCATION = {
  street: 'Heinrichstraße 44',
  city: '64283 Darmstadt',
  area: 'Darmstadt-Mitte · Nähe Luisenplatz',
  hours: [
    { day: 'Mo — Do', time: '11:30 — 21:00' },
    { day: 'Freitag', time: '11:30 — 22:00' },
    { day: 'Samstag', time: '12:00 — 22:00' },
    { day: 'Sonntag', time: '12:00 — 21:00' },
  ],
  pickup: '15 Min.',
  delivery: '35–50 Min.',
  ownerLine: 'Inhaber Farrokh Behyari · USt-IdNr. DE366243825',
};

window.Photo = function Photo({ src, alt, style, children, className }) {
  const B = window.BRAND;
  return (
    <div className={className} style={{
      background: `${B.wheat} url(${src}) center/cover no-repeat`,
      position: 'relative',
      overflow: 'hidden',
      ...style,
    }} role="img" aria-label={alt}>
      {children}
    </div>
  );
};

window.Icon = function Icon({ name, size = 20, stroke = 1.5, color = 'currentColor' }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'arrow':   return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case 'pin':     return <svg {...common}><path d="M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></svg>;
    case 'clock':   return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'star':    return <svg {...common}><path d="M12 2l3 7 7 .6-5.3 4.7L18 22l-6-4-6 4 1.3-7.7L2 9.6 9 9z"/></svg>;
    case 'leaf':    return <svg {...common}><path d="M3 21c0-8 6-14 18-18-1 12-7 18-15 18-1 0-3 0-3 0z"/><path d="M3 21l9-9"/></svg>;
    case 'flame':   return <svg {...common}><path d="M12 3s5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4 1-6 1-9z"/></svg>;
    default: return null;
  }
};

