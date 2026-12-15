export type Drawing = { src: string; alt: string; href: string };
export type Collection = {
  id: string;
  title: string;
  works: Drawing[];
};
export function drawingPath(id: string, number: number) {
  return `/art/${id}/${String(number).padStart(2, "0")}.webp`;
}

function folder(id: string, title: string, descriptions: string[]): Collection {
  return {
    id,
    title,
    works: descriptions.map((alt, i) => ({
      href: `/sketches/${id}#${i + 1}`,
      src: drawingPath(id, i + 1),
      alt,
    })),
  };
}
export const sketches = [
  folder("naruto", "naruto", [
    "Kakashi and Obito in blue and red",
    "Itachi and the Sharingan in red pencil",
    "Naruto and Kurama",
    "Kakashi in motion, black ink",
    "A circle of Sharingan eyes",
    "Two generations of Kakashi",
    "Itachi in charcoal and scarlet",
    "Naruto with a bowl of ramen",
    "A shinobi selfie in red and black",
    "Minato’s Hokage cloak",
  ]),
  folder("jjk", "jujutsu kaisen", [
    "Gojo in blue, black and red",
    "Yuta and Rika",
    "Gojo in round glasses",
    "Megumi and Mahoraga",
    "Megumi in shadow",
    "Sukuna, with pencils in the foreground",
    "Gojo smiling",
    "Maki with her glasses",
    "Sukuna in pencil",
    "Geto and Gojo",
  ]),
  folder("doodles", "doodles", [
    "Colour, flowers and a skateboard",
    "A yellow puffer and a blue deck",
    "Red stripes and blue goggles",
    "A page full of little faces",
    "A bucket hat and a tiny cloud",
    "A crowd under a cloud",
    "A pencil tucked into curly hair",
    "At the laptop",
    "A bucket hat and a laptop",
    "Sunglasses and a peace sign",
  ]),
];
// Keep all three homepage previews on the same subject as collections grow.
export const photos = sketches
  .filter(({ works }) => works.length >= 3)
  .map(({ works }) => works.slice(0, 3));
