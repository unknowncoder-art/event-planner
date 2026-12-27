export interface Item { id: string; name: string; note: string; image: string }

// Apni details yahan badlein
export const CONTACT = { phone: "+92 300 0000000", whatsapp: "923000000000", email: "hello@example.com" };

const item = (id: string, name: string, note: string): Item => ({ id, name, note, image: `/images/${id}.svg` });

export const EVENTS: Item[] = [
  item("birthday", "Birthday", "Cake table, theme decor"),
  item("mehndi", "Mehndi", "Colourful stage and seating"),
  item("wedding", "Baraat / Walima", "Stage, entrance, tables"),
  item("engagement", "Engagement", "Ring ceremony setup"),
];
export const ADDONS: Item[] = [
  item("flowers", "Flowers", "Fresh or artificial"),
  item("lights", "Lights", "Fairy and stage lights"),
  item("balloons", "Balloons", "Arches and bunches"),
];
