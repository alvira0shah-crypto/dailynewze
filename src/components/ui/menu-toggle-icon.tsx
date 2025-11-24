import React from 'react';

type MenuToggleIconProps = React.SVGProps<SVGSVGElement> & {
	open: boolean;
	duration?: number;
};

export function MenuToggleIcon({ open, duration = 300, ...props }: MenuToggleIconProps) {
	const style = {
		transition: `transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
	};

	return (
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
			<g style={style} transform={open ? 'translate(0, 2.5)' : 'translate(0, 0)'}>
				<g style={style} transform={open ? 'rotate(45, 12, 9.5)' : 'rotate(0, 12, 9.5)'}>
					<path d="M3 12h18" />
				</g>
			</g>
			<g style={style} transform={open ? 'translate(0, -2.5)' : 'translate(0, 0)'}>
				<g style={style} transform={open ? 'rotate(-45, 12, 14.5)' : 'rotate(0, 12, 14.5)'}>
					<path d="M3 7h18" style={style} transform={open ? 'translate(-5, 4.5)' : 'translate(0, 0)'} />
				</g>
			</g>
			<g style={style} transform={open ? 'translate(0, -2.5)' : 'translate(0, 0)'}>
				<g style={style} transform={open ? 'rotate(-45, 12, 14.5)' : 'rotate(0, 12, 14.5)'}>
					<path d="M3 17h18" style={style} transform={open ? 'translate(-5, -4.5)' : 'translate(0, 0)'} />
				</g>
			</g>
		</svg>
	);
}