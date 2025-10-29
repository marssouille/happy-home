// BOUTONS

interface ButtonProps {
  text: string;
  variant?: "accent" | "outline" | "nav" | "primary";
  onClick?: () => void;
  className?: string;
}

export function Button({ text, variant = "accent", onClick, className = "" }: ButtonProps) {
  const variants = {
    accent: "bg-[#c8915b] text-white hover:shadow-xl transform hover:scale-105",
    outline: "border-2 border-[#2D6A4F] text-[#2D6A4F] hover:bg-[#2D6A4F] hover:text-white",
    nav: "bg-[#373737] text-white hover:bg-[#2a2a2a]",
    primary: "border-2 border-[#2D6A4F] text-[#2D6A4F] bg-[#2D6A4F] text-white hover:text-primaryLight",
  };

  return (
    <button
      onClick={onClick}
      className={`
        px-6 py-3 rounded font-bold transition-all duration-300 cursor-pointer
        ${variants[variant]}
        ${className}
      `}
    >
      {text}
    </button>
  );
}