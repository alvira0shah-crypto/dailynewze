export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="180" height="32" viewBox="0 0 180 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="shine-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="50%" stopColor="hsl(var(--foreground))" />
                <stop offset="100%" stopColor="hsl(var(--primary))" />
                <animate attributeName="x1" from="-100%" to="100%" dur="5s" repeatCount="indefinite" />
                <animate attributeName="x2" from="0%" to="200%" dur="5s" repeatCount="indefinite" />
            </linearGradient>
        </defs>
        <text x="0" y="24" fontFamily="Poppins, sans-serif" fontSize="22" fontWeight="bold" fill="url(#shine-gradient)">
            Daily Newze
        </text>
    </svg>
)
  
