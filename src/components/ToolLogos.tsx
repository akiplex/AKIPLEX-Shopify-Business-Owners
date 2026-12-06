import React from 'react';

interface ToolLogoProps {
  id: string;
  name: string;
}

export const ToolLogo: React.FC<ToolLogoProps> = ({ id, name }) => {
  const renderMark = () => {
    switch (id) {
      case 'shopify':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <path
              fill="currentColor"
              className="text-[#95BF47]"
              d="M19.8 6.4c-.1-.6-.6-1-1.2-1-.5 0-1-.1-1-.1s-.8-.8-.9-.9c-.1-.1-.3-.1-.4-.1l-.6.2c-.3-.9-.9-1.7-2-1.7h-.2C13.2 2.3 12.7 2 12.2 2c-1.8 0-2.7 2.2-3 3.4l-2 .6c-.6.2-.6.2-.7.8L5 19.6 15.6 22l4.8-1.1L19.8 6.4zM14.3 4.8l-1.5.5c.2-1 .7-1.9 1.4-2.1.3.4.2 1.1.1 1.6zm-2.1-2c.2 0 .4.1.6.2-.6.3-1.1 1.1-1.3 2.2l-1.3.4c.3-1.2 1-2.8 2-2.8zm.4 13.7c-.8-.3-1.3-.5-1.3-1 0-.4.4-.7 1-.7.7 0 1.2.3 1.2.3l.4-1.3s-.5-.3-1.5-.3c-1.5 0-2.5.9-2.5 2.1 0 1.2 1.1 1.7 1.9 2 .8.3 1.1.6 1.1 1 0 .5-.4.8-1.1.8-.9 0-1.6-.4-1.6-.4l-.4 1.3s.7.4 1.8.4c1.6 0 2.7-.8 2.7-2.2 0-1.1-.9-1.6-1.7-2z"
            />
          </svg>
        );
      case 'klaviyo':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <path
              fill="currentColor"
              className="text-[#26D07C]"
              d="M20 5H4v14h16l-5.2-7L20 5z"
            />
          </svg>
        );
      case 'google-ads':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <path fill="currentColor" className="text-[#FBBC04]" d="M3.3 17.7l5.9-10.2 3.5 2-5.9 10.2a2 2 0 1 1-3.5-2z" />
            <path fill="currentColor" className="text-[#4285F4]" d="M14.8 4.5l5.9 10.2a2 2 0 1 1-3.5 2L11.3 6.5a2 2 0 1 1 3.5-2z" />
            <circle cx="5.2" cy="18.6" r="2.2" fill="currentColor" className="text-[#34A853]" />
          </svg>
        );
      case 'meta-ads':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#0081FB]"
              d="M7.5 17c-2.5 0-4-2.1-4-4.7 0-2.9 1.7-5.3 4.2-5.3 2 0 3.3 1.7 4.3 3.7 1-2 2.3-3.7 4.3-3.7 2.5 0 4.2 2.4 4.2 5.3 0 2.6-1.5 4.7-4 4.7-2 0-3.3-1.4-4.5-3.4-1.2 2-2.5 3.4-4.5 3.4z"
            />
          </svg>
        );
      case 'tiktok-ads':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <path
              fill="currentColor"
              className="text-[#25F4EE]"
              d="M16.6 5.8A4.2 4.2 0 0 1 14 2.5h-2.6v12.4a2.4 2.4 0 1 1-2.4-2.4c.2 0 .5 0 .7.1V9.9a5 5 0 1 0 4.3 5V8.6a6.7 6.7 0 0 0 3.9 1.3V7.3c-.5 0-1-.5-1.3-1.5z"
            />
          </svg>
        );
      case 'judgeme':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <path
              fill="currentColor"
              className="text-[#34D399]"
              d="M12 2.5l2.8 5.7 6.3.9-4.5 4.4 1.1 6.2L12 16.8l-5.7 2.9 1.1-6.2-4.5-4.4 6.3-.9L12 2.5z"
            />
          </svg>
        );
      case 'gsc':
      default:
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-[#4285F4]" />
            <path d="M15 15l5 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="text-[#34A853]" />
          </svg>
        );
    }
  };

  return (
    <div className="group flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#121826]/70 border border-white/[0.08] grayscale opacity-75 hover:grayscale-0 hover:opacity-100 hover:border-[#A3E635]/40 transition-all duration-200 select-none shrink-0">
      {renderMark()}
      <span className="text-sm font-semibold text-[#F8FAFC] whitespace-nowrap">
        {name}
      </span>
    </div>
  );
};
