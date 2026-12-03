import { founders } from "@/data/founders";

export function blogAuthor(name: string) {
  const founder = founders.find((person) => person.name.toLowerCase() === name.trim().toLowerCase());
  return founder ? { ...founder, image: founder.image.replace("/e_trim/", "/e_trim,w_400,c_limit/") } : undefined;
}
