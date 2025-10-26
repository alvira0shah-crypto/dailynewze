export default function PagesLayout({ children }: { children: React.ReactNode }) {
    return (
      <div className="bg-card rounded-xl p-8 shadow-sm">
        <div className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:mb-6 prose-h1:text-4xl prose-h1:pb-4 prose-h1:border-b prose-h2:text-2xl prose-h2:mt-8 prose-p:leading-relaxed prose-a:text-primary hover:prose-a:underline">
            {children}
        </div>
      </div>
    );
  }
  