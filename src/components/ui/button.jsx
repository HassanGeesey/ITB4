import { cn } from "@/lib/utils";

function Button({ className, variant = "default", size = "default", children, ...props }) {
  const baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";
  
  const variants = {
    default: "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg hover:shadow-blue-500/30 hover:shadow-xl hover:-translate-y-0.5",
    secondary: "bg-transparent border-2 border-white/30 text-white hover:border-cyan-400 hover:text-cyan-400 hover:-translate-y-0.5",
    outline: "border border-white/20 bg-transparent text-white hover:bg-white/5 hover:text-cyan-400",
    ghost: "bg-transparent text-gray-300 hover:bg-white/10 hover:text-cyan-400",
  };

  const sizes = {
    default: "h-11 px-6 py-2 text-sm",
    sm: "h-9 px-4 text-xs",
    lg: "h-12 px-8 text-base",
    icon: "h-10 w-10",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export { Button };
