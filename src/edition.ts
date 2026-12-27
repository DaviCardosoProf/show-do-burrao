export const math = false;
export const slug = "show-do-burrao";
export const name = "Show do Burrão";
export const guide = "https://davicardosoprof.github.io/show-do-burrao/";
export const category = (s: string) =>
  math && s === "Conhecimentos" ? "Matemática" : s;
