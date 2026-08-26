import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import FooterServer from "@/components/FooterServer";
import Breadcrumb from "@/components/catalog/Breadcrumb";
import { getBlogPost } from "@/lib/api/catalog";

function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};

  return {
    title: post.metaTitle || `${post.title} | Servicios Main PC`,
    description: post.metaDescription || post.excerpt || undefined,
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt || undefined,
      images: post.ogImageUrl ? [post.ogImageUrl] : post.coverImageUrl ? [post.coverImageUrl] : [],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main style={{ background: "#08090A" }}>
        <div className="mx-auto max-w-[900px] px-6 lg:px-12 pt-32">
          <Breadcrumb
            items={[
              { label: "Inicio", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />
        </div>

        {post.coverImageUrl && (
          <section className="pb-12">
            <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
              <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl">
                <Image
                  src={post.coverImageUrl}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  priority
                />
              </div>
            </div>
          </section>
        )}

        <article className="pb-24">
          <div className="mx-auto max-w-[900px] px-6 lg:px-12">
            <h1
              className="text-[clamp(32px,5vw,52px)] uppercase leading-none text-cream mb-4"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              {post.title}
            </h1>

            <div
              className="flex flex-wrap items-center gap-3 mb-10 text-[13px]"
              style={{ color: "rgba(240,244,255,0.50)", fontFamily: "var(--font-dm-sans)" }}
            >
              {post.publishedAt && <span>{formatDate(post.publishedAt)}</span>}
              {post.publishedAt && post.author?.name && <span aria-hidden="true">·</span>}
              {post.author?.name && <span>Por {post.author.name}</span>}
            </div>

            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
          </div>
        </article>
      </main>
      <FooterServer />
    </>
  );
}
