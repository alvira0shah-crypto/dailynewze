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
  
export const DribbbleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
    </svg>
  );
  
  export const PinterestIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
        <path d="M12.017 1.5c-5.96 0-10.796 4.836-10.796 10.796 0 4.205 2.424 7.843 5.796 9.548.06.115.08.26.03.404l-.5 1.503a.25.25 0 0 0 .335.283l1.83-.914a1.2 1.2 0 0 1 .807-.02c1.33.41 2.76.627 4.25.627 5.96 0 10.796-4.836 10.796-10.796S17.977 1.5 12.017 1.5zM8.74 13.923c-.538 0-.974-.436-.974-.974 0-1.02.43-1.89 1.003-2.61.34-.43.69-.9.69-1.535 0-.91-.53-1.638-1.18-1.638-.72 0-1.21.5-1.21 1.026 0 .39-.23.72-.56.72-.346 0-.626-.28-.626-.626 0-1.18.89-2.276 2.36-2.276 1.63 0 2.85 1.15 2.85 2.665 0 1.15-.55 2.085-1.33 2.736-.37.306-.57.65-.57 1.04 0 .58.46.97.97.97.97 0 1.77-.77 1.77-2.12 0-.82-.28-1.46-.78-2.02-.28-.31-.28-.74 0-1.05.32-.34.85-.38 1.2-.08 1.25 1.07 1.94 2.66 1.94 4.3 0 2.53-1.92 4.58-4.5 4.58-2.3 0-4.1-1.7-4.1-3.92 0-1.12.44-2.15 1.18-2.7.28-.2.28-.56 0-.76-.23-.19-.58-.16-.78.08-.6.5-1.02 1.29-1.02 2.2 0 .53.43.97.97.97z"/>
    </svg>
  );
  
  
