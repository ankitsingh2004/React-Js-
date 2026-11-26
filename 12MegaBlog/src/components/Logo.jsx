import React from 'react';

function Logo({ width = '100px' }) {
  return (
    <div style={{ width }} className="flex items-center">
      <span className="text-2xl font-bold text-white">BlogApp</span>
    </div>
  );
}

export default Logo;