
import React from 'react';

export const RobotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M4 14H2" />
    <path d="M22 14H20" />
    <path d="M12 4V8" />
    <circle cx="12" cy="4" r="2" />
    <path d="M8 12H8.01" />
    <path d="M16 12H16.01" />
  </svg>
);
