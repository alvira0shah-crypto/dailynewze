'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type BreadcrumbItem = {
  label: string;
  href: string;
};

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="mb-6 px-4 sm:px-8 pt-4 sm:pt-8">
      <nav aria-label="Breadcrumb">
        <ol className="inline-flex items-center flex-wrap gap-y-2 space-x-1 md:space-x-2 rounded-full bg-card border px-4 py-2 shadow-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.href} className="inline-flex items-center">
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center text-sm font-medium transition-colors",
                    isLast 
                      ? "text-foreground cursor-default" 
                      : "text-muted-foreground hover:text-primary"
                  )}
                  aria-current={isLast ? 'page' : undefined}
                  onClick={(e) => {
                    if (isLast) {
                      e.preventDefault();
                    }
                  }}
                >
                  {item.label}
                </Link>
                {!isLast && (
                  <ChevronRight className="w-4 h-4 text-muted-foreground mx-1" />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
