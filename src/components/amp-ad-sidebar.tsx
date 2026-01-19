import React from 'react';

declare global {
    namespace JSX {
        interface IntrinsicElements {
            'amp-ad': any;
        }
    }
}

declare module 'react' {
    interface HTMLAttributes<T> extends AriaAttributes, DOMAttributes<T> {
        overflow?: string;
    }
}

export function AmpAdSidebar() {
    return (
        <amp-ad
            width="100vw"
            height="320"
            type="adsense"
            data-ad-client="ca-pub-4216297294055065"
            data-ad-slot="5531187296"
            data-auto-format="rspv"
            data-full-width=""
        >
            <div overflow=""></div>
        </amp-ad>
    );
}
