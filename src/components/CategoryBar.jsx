import { categories } from "../data.js";

export default function CategoryBar() {
  return (
    <nav className="category-bar">
      {categories.map((c) => (
        <a key={c} href="#">
          {c}
        </a>
      ))}
    </nav>
  );
}
