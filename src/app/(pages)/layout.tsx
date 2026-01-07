'use client';

export default function PagesLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </div>
    );
}
