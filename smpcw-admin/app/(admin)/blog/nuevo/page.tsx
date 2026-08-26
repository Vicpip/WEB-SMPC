import BlogForm from "@/components/admin/BlogForm";

export default function NuevoBlogPostPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-text">Nuevo artículo</h1>
      <BlogForm />
    </div>
  );
}
