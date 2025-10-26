export default function PagesLayout({ children }: { children: React.ReactNode }) {
    return (
      <div className="bg-background">
        <div className="container mx-auto max-w-4xl px-4 py-8 sm:py-12">
          <div className="prose-custom">
            {children}
          </div>
        </div>
        <style jsx>{`
          .prose-custom {
            line-height: 1.75;
          }
          .prose-custom :global(h1) {
            font-size: 2.25rem; /* 36px */
            line-height: 2.5rem; /* 40px */
            font-weight: 700;
            margin-bottom: 2rem;
            border-bottom: 1px solid hsl(var(--border));
            padding-bottom: 1rem;
          }
          .prose-custom :global(h2) {
            font-size: 1.5rem; /* 24px */
            line-height: 2rem; /* 32px */
            font-weight: 600;
            margin-top: 2.5rem;
            margin-bottom: 1.5rem;
          }
          .prose-custom :global(p) {
            margin-bottom: 1.25rem;
          }
          .prose-custom :global(a) {
            color: hsl(var(--primary));
            text-decoration: underline;
            text-decoration-color: hsl(var(--primary) / 0.5);
            transition: color 0.2s ease-in-out;
          }
          .prose-custom :global(a:hover) {
            color: hsl(var(--primary));
          }
        `}</style>
      </div>
    );
  }
  