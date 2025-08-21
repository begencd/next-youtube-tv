import * as React from "react";
import { cn } from "@/lib/utils";

type InputSize = "sm" | "md" | "lg" | "xl";

interface InputProps extends React.ComponentProps<"input"> {
  inputSize?: InputSize;
}

function Input({ className, type, inputSize = "md", ...props }: InputProps) {
  // Boyuta göre Tailwind sınıfları
  const sizeClasses = {
    sm: "h-8 px-2 text-sm",
    md: "h-9 px-3 text-base md:text-sm",
    lg: "h-10 px-4 text-base",
    xl: "h-12 px-5 text-lg",
  };

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex w-full min-w-0 rounded-md border bg-transparent shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        sizeClasses[inputSize],
        inputSize === "sm" && "file:h-6",
        inputSize === "md" && "file:h-7",
        inputSize === "lg" && "file:h-8",
        inputSize === "xl" && "file:h-9",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}

export { Input };
