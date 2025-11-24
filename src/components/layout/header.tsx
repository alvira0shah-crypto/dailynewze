'use client';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { createPortal } from 'react-dom';
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { type LucideIcon } from 'lucide-react';
import {
	Users,
	FileText,
	Shield,
	RotateCcw,
	Handshake,
	HelpCircle,
} from 'lucide-react';
import { Logo } from '../icons';
import { getCategories } from '@/lib/data';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type LinkItem = {
	title: string;
	href: string;
	icon?: LucideIcon;
	description?: string;
};

export function Header() {
	const [open, setOpen] = React.useState(false);
	const scrolled = useScroll(10);
    const categories = getCategories();
    const pathname = usePathname();

    const mainNavLinks = [
        ...categories.map((c) => ({
          title: c.name,
          href: `/${c.slug}`,
          description: `Latest articles in ${c.name}`,
        })),
    ];

    const companyLinks: LinkItem[] = [
        {
            title: 'About Us',
            href: '/about',
            description: 'Learn more about our story and team',
            icon: Users,
        },
        {
            title: 'Contact Us',
            href: '/contact',
            description: 'Get in touch with us',
            icon: Handshake,
        },
    ];

    const legalLinks: LinkItem[] = [
        { title: 'Privacy Policy', href: '/privacy-policy', icon: Shield },
        { title: 'Cookies Policy', href: '/cookies-policy', icon: FileText },
        { title: 'Disclaimer', href: '/disclaimer', icon: HelpCircle },
        { title: 'DMCA', href: '/dmca', icon: RotateCcw },
    ];


	React.useEffect(() => {
		if (open) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [open]);

	return (
		<header
			className={cn('sticky top-0 z-50 w-full border-b border-transparent', {
				'bg-background/95 supports-[backdrop-filter]:bg-background/50 border-border backdrop-blur-lg':
					scrolled,
			})}
		>
			<nav className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
				<div className="flex items-center gap-5">
					<Link href="/" className="hover:bg-accent rounded-md p-2">
						<Logo />
					</Link>
					<NavigationMenu className="hidden md:flex">
						<NavigationMenuList>
							<NavigationMenuItem>
								<NavigationMenuTrigger className="bg-transparent">Categories</NavigationMenuTrigger>
								<NavigationMenuContent className="bg-background p-1 pr-1.5">
									<ul className="bg-popover grid w-[400px] grid-cols-1 gap-2 rounded-md border p-2 shadow md:w-[500px] lg:w-[600px] lg:grid-cols-2">
										{mainNavLinks.map((item, i) => (
											<li key={i}>
												<ListItem {...item} />
											</li>
										))}
									</ul>
								</NavigationMenuContent>
							</NavigationMenuItem>
                            <NavigationMenuItem>
								<NavigationMenuTrigger className="bg-transparent">Company</NavigationMenuTrigger>
								<NavigationMenuContent className="bg-background p-1 pr-1.5 pb-1.5">
									<div className="grid w-lg grid-cols-2 gap-2 md:w-[500px]">
										<ul className="bg-popover space-y-1 rounded-md border p-2 shadow">
											{companyLinks.map((item, i) => (
												<li key={i}>
													<ListItem {...item} />
												</li>
											))}
										</ul>
										<ul className="space-y-1 p-2">
											{legalLinks.map((item, i) => (
												<li key={i}>
													<NavigationMenuLink
														href={item.href}
														className={cn("flex p-2 hover:bg-accent flex-row rounded-md items-center gap-x-2", pathname === item.href && 'bg-accent/80 text-accent-foreground')}
													>
														{item.icon && <item.icon className="text-foreground size-4" />}
														<span className="font-medium text-sm">{item.title}</span>
													</NavigationMenuLink>
												</li>
											))}
										</ul>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>
						</NavigationMenuList>
					</NavigationMenu>
				</div>
				<div className="hidden items-center gap-2 md:flex">
					<Button variant="outline" asChild>
                        <Link href="/contact">Contact Us</Link>
                    </Button>
					<Button asChild>
                        <Link href="/">Get Started</Link>
                    </Button>
				</div>
				<Button
					size="icon"
					variant="outline"
					onClick={() => setOpen(!open)}
					className="md:hidden"
					aria-expanded={open}
					aria-controls="mobile-menu"
					aria-label="Toggle menu"
				>
					<MenuToggleIcon open={open} className="size-5" />
				</Button>
			</nav>
			<MobileMenu open={open} className="flex flex-col justify-between gap-2 overflow-y-auto">
                <div>
                    <span className="text-sm font-medium text-muted-foreground px-2">Categories</span>
                    <div className="flex w-full flex-col gap-y-1 mt-1">
                        {mainNavLinks.map((link) => (
                            <ListItem key={link.title} {...link} onClick={() => setOpen(false)} />
                        ))}
                    </div>
                    <span className="text-sm font-medium text-muted-foreground px-2 mt-4 block">Company</span>
                    <div className="flex w-full flex-col gap-y-1 mt-1">
                        {companyLinks.map((link) => (
                            <ListItem key={link.title} {...link} onClick={() => setOpen(false)} />
                        ))}
                    </div>
                     <span className="text-sm font-medium text-muted-foreground px-2 mt-4 block">Legal</span>
                    <div className="flex w-full flex-col gap-y-1 mt-1">
                        {legalLinks.map((link) => (
                            <ListItem key={link.title} {...link} onClick={() => setOpen(false)} />
                        ))}
                    </div>
                </div>
				<div className="flex flex-col gap-2">
					<Button variant="outline" className="w-full bg-transparent" asChild>
                        <Link href="/contact" onClick={() => setOpen(false)}>Contact Us</Link>
					</Button>
					<Button className="w-full" asChild>
                        <Link href="/" onClick={() => setOpen(false)}>Get Started</Link>
                    </Button>
				</div>
			</MobileMenu>
		</header>
	);
}

type MobileMenuProps = React.ComponentProps<'div'> & {
	open: boolean;
};

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
	if (!open || typeof window === 'undefined') return null;

	return createPortal(
		<div
			id="mobile-menu"
			className={cn(
				'bg-background/95 supports-[backdrop-filter]:bg-background/50 backdrop-blur-lg',
				'fixed top-14 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-y md:hidden',
			)}
		>
            <div className="p-4">
                <SheetHeader>
                    <SheetTitle className="sr-only">Menu</SheetTitle>
                </SheetHeader>
                <div
                    data-slot={open ? 'open' : 'closed'}
                    className={cn(
                        'data-[slot=open]:animate-in data-[slot=open]:zoom-in-97 ease-out',
                        'size-full',
                        className,
                    )}
                    {...props}
                >
                    {children}
                </div>
            </div>
		</div>,
		document.body,
	);
}

function ListItem({
	title,
	description,
	icon: Icon,
	className,
	href = '#',
    ...props
}: Omit<React.ComponentProps<typeof NavigationMenuLink>, 'href'> & LinkItem) {
    const pathname = usePathname();
	return (
		<NavigationMenuLink asChild>
			<Link href={href} className={cn('w-full flex flex-row gap-x-2 data-[active=true]:focus:bg-accent data-[active=true]:hover:bg-accent data-[active=true]:bg-accent/50 data-[active=true]:text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground rounded-sm p-2', className, pathname === href && 'bg-accent/80')} {...props}>
                {Icon && (
				    <div className="bg-background/40 flex aspect-square size-12 items-center justify-center rounded-md border shadow-sm">
					    <Icon className="text-foreground size-5" />
				    </div>
                )}
				<div className="flex flex-col items-start justify-center">
					<span className="font-medium">{title}</span>
					{description && <span className="text-muted-foreground text-xs">{description}</span>}
				</div>
			</Link>
		</NavigationMenuLink>
	);
}


function useScroll(threshold: number) {
	const [scrolled, setScrolled] = React.useState(false);

	const onScroll = React.useCallback(() => {
		setScrolled(window.scrollY > threshold);
	}, [threshold]);

	React.useEffect(() => {
		window.addEventListener('scroll', onScroll);
		return () => window.removeEventListener('scroll', onScroll);
	}, [onScroll]);

	React.useEffect(() => {
		onScroll();
	}, [onScroll]);

	return scrolled;
}