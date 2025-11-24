'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  const [isScrolled, setIsScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainNavLinks = [
    ...categories.map((c) => ({ href: `/${c.slug}`, label: c.name })),
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        isScrolled ? 'py-2' : 'py-4'
      )}
    >
      <div
        className={cn(
          'mx-auto w-[95%] max-w-6xl rounded-xl border transition-all duration-300',
          'bg-background/90 supports-[backdrop-filter]:bg-background/80 backdrop-blur-lg',
          isScrolled ? 'shadow-md' : 'shadow-sm'
        )}
      >
        <nav className="flex items-center justify-between p-2">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-md px-2 py-1 transition-colors hover:bg-accent"
          >
            <Logo />
          </Link>
          <div className="hidden items-center gap-1 lg:flex">
            {mainNavLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  className={cn(
                    buttonVariants({ variant: 'ghost', size: 'sm' }),
                    isActive && 'bg-accent/80 text-accent-foreground'
                  )}
                  href={link.href}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" asChild className="hidden lg:flex">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button size="icon" variant="outline" className="lg:hidden">
                  <MenuIcon className="size-4" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                className="bg-background/95 supports-[backdrop-filter]:bg-background/80 flex flex-col gap-0 backdrop-blur-lg sm:max-w-xs"
                side="left"
              >
                <SheetHeader className="p-4">
                  <SheetTitle className="sr-only">Menu</SheetTitle>
                  <Link href="/" onClick={() => setOpen(false)}>
                    <Logo />
                  </Link>
                </SheetHeader>
                <div className="flex-1 space-y-2 overflow-y-auto px-4 pt-4 pb-5">
                  {mainNavLinks.map((link) => (
                    <Link
                      key={link.href}
                      className={buttonVariants({
                        variant: 'ghost',
                        className: 'justify-start w-full text-base',
                      })}
                      href={link.href}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <SheetFooter className="p-4 border-t">
                  <Button asChild className="w-full">
                    <Link href="/contact" onClick={() => setOpen(false)}>
                      Contact Us
                    </Link>
                  </Button>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
}
