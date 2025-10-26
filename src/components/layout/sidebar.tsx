"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getCategories } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/icons";
import { Home, Rss, Settings, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Sidebar() {
  const pathname = usePathname();
  const categories = getCategories();

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    ...categories.map((cat) => ({
      href: `/${cat.slug}`,
      label: cat.name,
      icon: Rss,
    })),
  ];

  const NavLink = ({ href, icon: Icon, children }: { href: string; icon: React.ComponentType<{className?: string}>; children: React.ReactNode }) => (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-primary",
        pathname === href && "bg-primary/10 text-primary"
      )}
    >
      <Icon className="h-4 w-4" />
      {children}
    </Link>
  );

  return (
    <aside className="hidden w-64 flex-col border-r bg-card p-4 md:flex">
      <div className="flex h-14 items-center px-2 mb-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Logo />
        </Link>
      </div>
      <div className="relative mb-4">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
        <Input
          type="search"
          placeholder="Search..."
          className="w-full rounded-lg bg-secondary pl-8"
        />
      </div>
      <nav className="flex flex-1 flex-col gap-2">
        <p className="px-3 text-xs font-semibold uppercase text-gray-400">Navigation</p>
        {navLinks.map((link) => (
          <NavLink key={link.href} href={link.href} icon={link.icon}>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-2">
         <p className="px-3 text-xs font-semibold uppercase text-gray-400">Account</p>
        <Link
          href="#"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-primary"
        >
          <Settings className="h-4 w-4" />
          Settings
        </Link>
      </div>
    </aside>
  );
}
