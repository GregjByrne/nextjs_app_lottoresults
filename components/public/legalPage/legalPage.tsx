export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4 py-6">
      <article className="mx-auto max-w-3xl rounded-lg bg-white p-4 text-gray-900 sm:p-8">
        <h1 className="text-3xl font-bold">{title}</h1>
        {updated && <p className="mt-1 text-sm text-gray-500">Last updated: {updated}</p>}
        <div className="prose mt-6 max-w-none">{children}</div>
      </article>
    </div>
  );
}