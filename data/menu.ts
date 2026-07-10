export type MenuTag = "vegetarisch" | "vegan" | "scharf" | "hausgemacht";
export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price: number;
  tags?: MenuTag[];
  image?: string;
  isAvailable: boolean;
};
export type MenuCategory = { id: string; name: string; note?: string; items: MenuItem[] };

export const MENU: MenuCategory[] = [
  {
    id: "vorspeisen", name: "Zum Anfangen", note: "Klein auf den Tisch, am besten zum Teilen.", items: [
      { id: "bruschetta", name: "Bruschetta Luciano", description: "Tomaten, Knoblauch, Basilikum, Olivenöl", price: 7.8, tags: ["vegan"], image: "/images/gallery-08.jpg", isAvailable: true },
      { id: "antipasti", name: "Antipasti della Casa", description: "Gegrilltes Gemüse, Salami, Käse, Oliven", price: 14.5, image: "/images/gallery-11.jpg", isAvailable: true },
      { id: "caprese", name: "Caprese", description: "Tomaten, Mozzarella, Basilikum", price: 9.5, tags: ["vegetarisch"], isAvailable: true },
      { id: "garnelen", name: "Garnelen aus der Pfanne", description: "Knoblauch, Petersilie, Weißwein, Brot", price: 13.9, isAvailable: true },
      { id: "salat-klein", name: "Kleiner Beilagensalat", description: "Blattsalat, Gurke, Tomate, Hausdressing", price: 5.2, tags: ["vegetarisch"], isAvailable: true },
    ],
  },
  {
    id: "pizza", name: "Aus dem Steinofen", note: "Dünner Boden, kräftiger Rand, 380 °C.", items: [
      { id: "margherita", name: "Pizza Margherita", description: "Tomate, Mozzarella, Basilikum", price: 10.5, tags: ["vegetarisch"], image: "/images/pizza.jpg", isAvailable: true },
      { id: "salame", name: "Pizza Salame", description: "Tomate, Mozzarella, italienische Salami", price: 12.2, image: "/images/pizza.jpg", isAvailable: true },
      { id: "diavola", name: "Pizza Diavola", description: "Scharfe Salami, Peperoni, Zwiebeln", price: 13.4, tags: ["scharf"], image: "/images/pizza.jpg", isAvailable: true },
      { id: "funghi", name: "Pizza Funghi", description: "Frische Champignons, Mozzarella, Petersilie", price: 11.8, tags: ["vegetarisch"], isAvailable: true },
      { id: "prosciutto", name: "Pizza Prosciutto", description: "Hinterschinken, Mozzarella", price: 12.4, isAvailable: true },
      { id: "tonno", name: "Pizza Tonno e Cipolla", description: "Thunfisch, rote Zwiebeln, Kapern", price: 13.6, isAvailable: true },
      { id: "luciano", name: "Pizza Luciano", description: "Salsiccia, Champignons, rote Zwiebeln, Chiliöl", price: 14.8, tags: ["scharf"], image: "/images/pizza.jpg", isAvailable: true },
      { id: "verdure", name: "Pizza Verdure", description: "Zucchini, Paprika, Aubergine, Oliven", price: 13.2, tags: ["vegetarisch"], isAvailable: true },
    ],
  },
  {
    id: "pasta", name: "Pasta", note: "Saucen kochen wir selbst. Brot zum Auftunken gibt es dazu.", items: [
      { id: "aglio", name: "Spaghetti Aglio e Olio", description: "Knoblauch, Petersilie, Chili, Olivenöl", price: 11.2, tags: ["vegan", "scharf"], isAvailable: true },
      { id: "carbonara", name: "Spaghetti Carbonara", description: "Guanciale, Ei, Pecorino – ohne Sahne", price: 13.8, image: "/images/pasta.jpg", isAvailable: true },
      { id: "bolognese", name: "Tagliatelle al Ragù", description: "Langsam gekochtes Rinderragout, Parmesan", price: 14.5, tags: ["hausgemacht"], image: "/images/pasta.jpg", isAvailable: true },
      { id: "arrabbiata", name: "Penne all’Arrabbiata", description: "Tomate, Knoblauch, Chili, Petersilie", price: 11.9, tags: ["vegan", "scharf"], isAvailable: true },
      { id: "lachs", name: "Tagliatelle mit Lachs", description: "Lachs, Zucchini, Weißwein-Sahne", price: 16.9, isAvailable: true },
      { id: "ravioli", name: "Ravioli des Tages", description: "Heute mit Ricotta und Spinat, Salbeibutter", price: 15.2, tags: ["vegetarisch", "hausgemacht"], isAvailable: true },
      { id: "lasagne", name: "Lasagne al Forno", description: "Rinderragout, Béchamel, Mozzarella", price: 14.2, tags: ["hausgemacht"], isAvailable: true },
    ],
  },
  {
    id: "klassiker", name: "Aus der Gaststätte", note: "Für den großen Hunger – mit Salat oder Tagesgemüse.", items: [
      { id: "schnitzel-wiener", name: "Schnitzel Wiener Art", description: "Pommes frites, Zitrone", price: 16.8, image: "/images/schnitzel.jpg", isAvailable: true },
      { id: "jaeger", name: "Jägerschnitzel", description: "Champignonrahm, Bratkartoffeln", price: 18.2, isAvailable: true },
      { id: "cordon", name: "Cordon bleu", description: "Schinken, Käse, Pommes frites", price: 19.4, isAvailable: true },
      { id: "rumpsteak", name: "Rumpsteak vom Grill", description: "Röstzwiebeln, Kräuterbutter, Bratkartoffeln", price: 25.9, isAvailable: true },
      { id: "bratwurst", name: "Hausmacher Bratwürste", description: "Sauerkraut, Brot, scharfer Senf", price: 13.8, isAvailable: true },
      { id: "wurstsalat", name: "Schweizer Wurstsalat", description: "Emmentaler, Zwiebeln, Essiggurke, Brot", price: 12.5, isAvailable: true },
    ],
  },
  {
    id: "fisch", name: "Fisch", note: "Was gut aussieht, kommt in die Pfanne.", items: [
      { id: "dorade", name: "Dorade vom Grill", description: "Rosmarinkartoffeln, Grillgemüse", price: 23.8, image: "/images/fish.jpg", isAvailable: true },
      { id: "calamari", name: "Calamari fritti", description: "Zitrone, Knoblauchdip, Salat", price: 17.6, isAvailable: true },
      { id: "zander", name: "Zanderfilet", description: "Weißweinbutter, Petersilienkartoffeln", price: 22.5, isAvailable: false },
      { id: "fischteller", name: "Lucianos Fischteller", description: "Vom Grill, mit Gemüse und Zitronenöl", price: 26.5, isAvailable: true },
    ],
  },
  {
    id: "dessert", name: "Noch etwas", note: "Ein Espresso passt immer noch daneben.", items: [
      { id: "tiramisu", name: "Tiramisù", description: "Nach Lucianos Rezept", price: 7.2, tags: ["hausgemacht"], image: "/images/gallery-04.jpg", isAvailable: true },
      { id: "panna", name: "Panna cotta", description: "Beeren, Amarettini", price: 6.8, tags: ["hausgemacht"], isAvailable: true },
      { id: "gelato", name: "Gelato misto", description: "Drei Kugeln, Sahne", price: 6.5, tags: ["vegetarisch"], isAvailable: true },
      { id: "affogato", name: "Affogato", description: "Vanilleeis, doppelter Espresso", price: 5.9, tags: ["vegetarisch"], isAvailable: true },
      { id: "espresso", name: "Espresso", description: "Kurz und kräftig", price: 2.8, isAvailable: true },
    ],
  },
];
