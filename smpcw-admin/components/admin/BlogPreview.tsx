interface BlogPreviewProps {
  html: string;
}

export default function BlogPreview({ html }: BlogPreviewProps) {
  return (
    <div className="min-h-[400px] max-h-[600px] overflow-y-auto rounded-md border border-border bg-bg p-6">
      {html.trim() ? (
        <div className="editor-prose" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <p className="text-sm text-text-secondary">Sin contenido aún.</p>
      )}
    </div>
  );
}
