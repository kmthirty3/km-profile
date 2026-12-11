interface LiveProjectButtonProps {
  onClick?: () => void;
  className?: string;
}

export function LiveProjectButton({ onClick, className = '' }: LiveProjectButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer rounded-full border border-[#D7E2EA]/45 hover:border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D7E2EA]/10 focus-visible:ring-2 focus-visible:ring-[#D7E2EA] ${className}`}
    >
      Live Project
    </button>
  );
}
