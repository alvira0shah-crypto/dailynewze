'use client';

import * as React from 'react';
import Link from 'next/link';
import { LayoutGrid, MenuIcon } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Category } from '@/types';
import { Logo } from '../icons';

export function Header({ categories }: { categories: Category[] }) {
  const [open, setOpen] = React.useState(false);

  return (
    <header
      className={cn(
        'sticky top-5 z-50',
        'mx-auto w-[95%] max-w-6xl rounded-2xl border shadow-md',
        'bg-background/90 supports-[backdrop-filter]:bg-background/80 backdrop-blur-lg'
      )}
    >
      <nav className="mx-auto flex items-center justify-between p-2">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Logo />
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {categories.map((link) => (
            <a
              key={link.id}
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
              href={`/${link.slug}`}
            >
              {link.name}
            </a>
          ))}
          <a
            className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            href="/about"
          >
            About
          </a>
          <a
            className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            href="/contact"
          >
            Contact
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="lg:hidden">
                <MenuIcon className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent
              className="bg-background/95 supports-[backdrop-filter]:bg-background/80 gap-0 backdrop-blur-lg w-full max-w-sm"
              side="left"
            >
              <SheetHeader>
                <SheetTitle className="sr-only">Menu</SheetTitle>
              </SheetHeader>
              <div className="grid gap-y-2 overflow-y-auto px-4 pt-12 pb-5">
                {categories.map((link) => (
                  <a
                    key={link.id}
                    className={buttonVariants({
                      variant: 'ghost',
                      className: 'justify-start text-lg',
                    })}
                    href={`/${link.slug}`}
                    onClick={() => setOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  className={buttonVariants({
                    variant: 'ghost',
                    className: 'justify-start text-lg',
                  })}
                  href="/about"
                  onClick={() => setOpen(false)}
                >
                  About
                </a>
                <a
                  className={buttonVariants({
                    variant: 'ghost',
                    className: 'justify-start text-lg',
                  })}
                  href="/contact"
                  onClick={() => setOpen(false)}
                >
                  Contact
                </a>
              </div>
              <SheetFooter className="p-4">
                <Button asChild className="w-full">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
