import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            {...props}>
            <path d="M20 10.5h-5.5"/>
            <path d="M22 6.5h-7.5"/>
            <path d="M11.5 6.5h-9"/>
            <path d="M4.5 10.5h-2"/>
            <path d="M7 10.5a2.5 2.5 0 0 1-5 0V8a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v2.5"/>
            <path d="M19.5 15.5a2.5 2.5 0 0 1-5 0V13a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v2.5"/>
            <path d="m14.5 10.5 5-4"/>
            <path d="M9 10.5 4 6.5"/>
        </svg>
    );
}
