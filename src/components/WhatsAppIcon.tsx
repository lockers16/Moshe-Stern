import React from 'react';

interface WhatsAppIconProps {
  className?: string;
}

export const WhatsAppIcon: React.FC<WhatsAppIconProps> = ({ className = 'w-5 h-5' }) => {
  return (
    <img
      src="/assets/whatsapp-white.png"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain pointer-events-none select-none`}
    />
  );
};
