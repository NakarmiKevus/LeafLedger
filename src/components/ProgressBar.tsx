type ProgressBarProps = {
  value: number;
  className?: string;
};

function ProgressBar({ value, className = "" }: ProgressBarProps) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div
      className={`w-full h-2 bg-neutral-200 rounded-full overflow-hidden ${className}`}
      role="progressbar"
      aria-valuenow={safeValue}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full bg-[#003B1B] rounded-full transition-all duration-300"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

export default ProgressBar;
