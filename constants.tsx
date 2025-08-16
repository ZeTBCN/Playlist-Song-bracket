import React from 'react';

export const TrophyIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a9.75 9.75 0 0 1-4.874-1.971 2.25 2.25 0 0 1-1.321-2.112V9.366c0-1.25.996-2.251 2.24-2.251h13.372c1.244 0 2.24 1.001 2.24 2.251v5.303c0 .939-.533 1.76-1.32 2.112a9.75 9.75 0 0 1-4.875 1.971Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75v-6.363c0-.49-.404-.89-1.002-.89H8.502c-.6 0-1.002.4-1.002.89v6.363M12 15.75v3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 12 9.75Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 3.75H9" />
    </svg>
);

export const LoadingSpinner = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);
