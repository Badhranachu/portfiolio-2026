import { ImageIcon } from "lucide-react";

// Stand-in for a real screenshot. Swap by passing `src` (an imported image)
// once real assets are available — falls back to this placeholder otherwise.
export default function ImagePlaceholder({ src, alt = "", label, className = "" }) {
  if (src) {
    return <img src={src} alt={alt} className={className} />;
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy-50 to-navy-100 text-navy-400 dark:from-navy-800 dark:to-navy-900 dark:text-navy-500 ${className}`}
    >
      <ImageIcon size={28} strokeWidth={1.5} />
      <span className="px-4 text-center text-xs font-medium">
        {label ?? "Screenshot placeholder — swap in src/assets/projects"}
      </span>
    </div>
  );
}
