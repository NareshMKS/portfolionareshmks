import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-[hsl(var(--background))] text-[hsl(var(--foreground))] z-[9999] transition-colors duration-300">
      {/* Rotating gradient ring */}
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-[hsl(var(--primary))] animate-spin"></div>
        <div className="absolute inset-3 rounded-full border-4 border-t-transparent border-[hsl(var(--primary))/0.5] animate-[spin_1.5s_linear_infinite_reverse]"></div>
      </div>

      {/* Loading text */}
      <span className="mt-6 text-lg font-semibold tracking-wide animate-pulse">
        Loading<span className="animate-bounce">...</span>
      </span>
    </div>
  );
};

export default Loader;
