import { cn } from "@/lib/utils";

function Badge({ className, variant = "default", children, ...props }) {
  const variants = {
    default: "border-transparent bg-blue-500/20 text-blue-400",
    secondary: "border-transparent bg-slate-800 text-gray-400",
    outline: "border-blue-500/30 text-blue-400 bg-blue-500/10",
    accent: "border-transparent bg-cyan-500/20 text-cyan-400",
  };

  return (
    <div 
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        variants[variant],
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
}

export { Badge };
