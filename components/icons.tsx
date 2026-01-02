
import React from 'react';

export const CheckIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

export const XIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const TrophyIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a9.75 9.75 0 01-4.874-1.97m18.748 0a9.75 9.75 0 00-4.874-1.97m-13.998 0A9.75 9.75 0 0112 3c2.225 0 4.29.833 5.926 2.206M12 6v1.5m0 9V15m0-6H9m6 0h-3" />
    </svg>
);

export const ShareIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.195.025.39.044.586.06.337.033.68.054 1.026.065m-1.612-1.612a2.25 2.25 0 113.224 0m-3.224 0a2.25 2.25 0 00-1.612 1.612M7.217 10.907a2.25 2.25 0 011.612-1.612m1.612 1.612a2.25 2.25 0 013.224 0m-3.224 0c.195.025.39.044.586.06.337.033.68.054 1.026.065m-1.612 1.612a2.25 2.25 0 100-2.186m0 2.186a2.25 2.25 0 001.612-1.612m-1.612 1.612a2.25 2.25 0 01-3.224 0m3.224 0c-.195-.025-.39-.044-.586-.06-.337-.033-.68-.054-1.026-.065m1.612-1.612a2.25 2.25 0 100 2.186m0-2.186c-.195-.025-.39-.044-.586-.06-.337-.033-.68-.054-1.026-.065M14.783 12c0 .89.333 1.71.888 2.348m-1.776-4.696a2.25 2.25 0 00-3.224 0m3.224 0a2.25 2.25 0 011.612 1.612m-1.612-1.612a2.25 2.25 0 00-1.612-1.612" />
    </svg>
);
