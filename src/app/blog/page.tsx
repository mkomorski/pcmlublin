import { buildPageMetadata } from "../seo-config";

export const metadata = buildPageMetadata({
  path: "blog",
  title: "Blog",
  description: "Blog Polskiego Centrum Mediacji Oddział w Lublinie – wkrótce.",
});

export default function Blog() {
  return (
    <div>
      <h1>Blog</h1>
      <h3>Strona w budowie! Zapraszamy wkrótce</h3>
    </div>
  );
}
