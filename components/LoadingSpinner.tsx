"use client";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  message?: string;
}

export default function LoadingSpinner({ size = "md", message }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-6 h-6 border-2",
    md: "w-10 h-10 border-3",
    lg: "w-16 h-16 border-4",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      {/* Gradient Spinner with Glow */}
      <div className="relative">
        {/* Glow effect */}
        <div
          className={`absolute inset-0 ${sizeClasses[size]} rounded-full blur-md opacity-50`}
          style={{
            background: "linear-gradient(135deg, var(--accent-purple), var(--accent-gold))",
          }}
        />
        {/* Spinner */}
        <div
          className={`${sizeClasses[size]} rounded-full animate-spin relative`}
          style={{
            background: `conic-gradient(from 0deg, var(--accent-purple), var(--accent-gold), var(--accent-purple))`,
            mask: "radial-gradient(farthest-side, transparent calc(100% - 4px), #fff calc(100% - 4px))",
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 4px), #fff calc(100% - 4px))",
          }}
          role="status"
          aria-label="Loading"
        />
      </div>
      {message && (
        <p className="text-sm animate-shimmer font-medium">{message}</p>
      )}
    </div>
  );
}
