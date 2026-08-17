import React from 'react';

export default function Logo({ size = 'md', className = '' }) {
  const dimensions = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-24 h-24' : 'w-14 h-14';
  
  return (
    <div className={`relative inline-flex items-center justify-center flex-shrink-0 ${dimensions} ${className}`}>
      <img
        src="/logo.jpg"
        alt="Federal Polytechnic Oko Emblem"
        className="w-full h-full object-contain drop-shadow-md rounded-full bg-white p-0.5"
      />
    </div>
  );
}
