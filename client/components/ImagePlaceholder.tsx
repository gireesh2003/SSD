interface ImagePlaceholderProps {
  /**
   * The emoji or icon to display in the placeholder
   * @default '📸'
   */
  icon?: string;
  /**
   * The main text to display
   * @default 'Add Image'
   */
  title?: string;
  /**
   * Smaller subtitle text
   */
  subtitle?: string;
  /**
   * Size variant of the placeholder
   * @default 'md'
   */
  size?: "sm" | "md" | "lg" | "xl";
  /**
   * Background gradient colors
   * @default 'from-blue-100 to-blue-50'
   */
  gradientFrom?: string;
  gradientTo?: string;
  /**
   * CSS classes to apply to the container
   */
  className?: string;
}

const sizeClasses = {
  sm: "h-40",
  md: "h-64",
  lg: "h-80",
  xl: "h-96",
};

const iconSizes = {
  sm: "text-4xl",
  md: "text-6xl",
  lg: "text-7xl",
  xl: "text-8xl",
};

export default function ImagePlaceholder({
  icon = "📸",
  title = "Add Image",
  subtitle,
  size = "md",
  gradientFrom = "from-blue-100",
  gradientTo = "to-blue-50",
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`
        bg-gradient-to-br ${gradientFrom} ${gradientTo}
        rounded-xl border-2 border-dashed border-blue-300
        flex items-center justify-center
        ${sizeClasses[size]}
        ${className}
      `}
    >
      <div className="text-center pointer-events-none">
        <div className={`${iconSizes[size]} mb-3 opacity-60`}>{icon}</div>
        <p className="text-gray-700 font-semibold">{title}</p>
        {subtitle && <p className="text-gray-500 text-sm mt-2">{subtitle}</p>}
      </div>
    </div>
  );
}
