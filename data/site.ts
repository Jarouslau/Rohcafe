export type MenuItem = {
  name: string;
  price: string;
  measure?: string;
};

export type MenuCategory = {
  key: string;
  label: string;
  note?: string;
  items: MenuItem[];
};

export const cafeInfo = {
  addressShort: "pri Istropolise",
  addressFull: "Vajnorská, Trnavské mýto, Bratislava",
  hoursShort: "Po-Pia 08:00-22:00",
  hoursFull: "Po-Pia 08:00-22:00 / víkend podľa programu",
  mapUrl: "https://maps.google.com/?q=Istropolis%20Bratislava"
};

export const navItems = [
  { label: "Info", href: "#info" },
  { label: "Ponuka", href: "#ponuka" },
  { label: "O nás", href: "#onas" },
  { label: "Kontakt", href: "#kontakt" }
];

export const menuCategories: MenuCategory[] = [
  {
    key: "coffee",
    label: "Káva",
    note: "Espresso klasika, filter a mliečne kávy.",
    items: [
      { name: "Espresso", measure: "9 g", price: "2.20" },
      { name: "Espresso doppio", measure: "18 g", price: "3.20" },
      { name: "Cappuccino", measure: "180 ml", price: "3.20" },
      { name: "Flat white", measure: "180 ml", price: "3.80" },
      { name: "Filter", measure: "250 ml", price: "3.50" },
      { name: "Cold brew", measure: "250 ml", price: "3.90" }
    ]
  },
  {
    key: "drinks",
    label: "Nápoje",
    note: "Limonády, čaj, matcha a veci bez kávy.",
    items: [
      { name: "Domáca limonáda", measure: "300 ml", price: "3.80" },
      { name: "Matcha latte", measure: "250 ml", price: "4.20" },
      { name: "Chai latte", measure: "250 ml", price: "4.00" },
      { name: "Čaj", measure: "300 ml", price: "3.20" },
      { name: "Minerálka", measure: "330 ml", price: "2.40" }
    ]
  },
  {
    key: "bar",
    label: "Bar",
    note: "Víno, pivo a jednoduchý bar po káve.",
    items: [
      { name: "Víno rozlievané", measure: "150 ml", price: "4.20" },
      { name: "Prosecco", measure: "100 ml", price: "4.00" },
      { name: "Pivo na čape", measure: "400 ml", price: "3.80" },
      { name: "Aperol spritz", measure: "250 ml", price: "6.50" },
      { name: "Negroni", measure: "120 ml", price: "7.50" }
    ]
  },
  {
    key: "food",
    label: "Koláče",
    note: "Koláče a malé veci podľa dennej vitríny.",
    items: [
      { name: "Banana bread", price: "3.20" },
      { name: "Cheesecake", price: "4.20" },
      { name: "Veterník", price: "3.90" },
      { name: "Croissant", price: "2.80" },
      { name: "Slaný snack", price: "4.50" }
    ]
  }
];

export const specials: MenuItem[] = [
  { name: "Batch brew", measure: "250 ml", price: "3.50" },
  { name: "Espresso tonic", measure: "300 ml", price: "4.80" },
  { name: "Koláč dňa", price: "4.20" }
];

export const galleryImages = [
  {
    src: "/assets/roh-photo-interior.png",
    alt: "Interiér kaviarne ROH s barom a vitrínou",
    className: "gallery-shot gallery-shot-a"
  },
  {
    src: "/assets/roh-photo-espresso.png",
    alt: "Espresso pripravené na bare",
    className: "gallery-shot gallery-shot-b"
  },
  {
    src: "/assets/roh-photo-people.png",
    alt: "Ľudia pri káve v ROH",
    className: "gallery-shot gallery-shot-c"
  },
  {
    src: "/assets/roh-photo-exterior.png",
    alt: "Exteriér kaviarne na rohu pri Istropolise",
    className: "gallery-shot gallery-shot-d"
  },
  {
    src: "/assets/roh-photo-day.png",
    alt: "Šálka kávy pri okne v dennom svetle",
    className: "gallery-shot gallery-shot-e"
  },
  {
    src: "/assets/roh-photo-night.png",
    alt: "Večerná atmosféra baru v ROH",
    className: "gallery-shot gallery-shot-f"
  },
  {
    src: "/assets/rohbudova.png",
    alt: "Rohová budova kaviarne ROH v Bratislave",
    className: "gallery-shot gallery-shot-g"
  }
];
