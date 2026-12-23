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
  folder("naruto", "Naruto", [

  ]),
  folder("jjk", "Jujutsu Kaisen", [

  ]),
  folder("doodles", "Doodles", [

  ]),
];
