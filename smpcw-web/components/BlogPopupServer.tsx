import BlogPopup from "@/components/BlogPopup";
import { getBlogPosts } from "@/lib/api/catalog";

export default async function BlogPopupServer() {
  const posts = await getBlogPosts();

  if (posts.length === 0) return null;

  const articulos = posts.slice(0, 3).map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    coverImageUrl: post.coverImageUrl,
  }));

  return <BlogPopup articulos={articulos} />;
}
