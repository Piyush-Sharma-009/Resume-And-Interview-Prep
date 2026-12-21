import './spinner.scss'

export default function CircularProgress({
  size = 48,
  strokeWidth = 4,
  progress = null,
  color = "#2563eb",
  trackColor = "#374151",
  showLabel = false,
  className = "",
  message = "",
}) {
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;

  const isIndeterminate = progress === null || progress === undefined;
  const clampedProgress = Math.min(100, Math.max(0, Number(progress) || 0));
  const strokeDashoffset = circumference - (clampedProgress / 100) * circumference;

  return (
    <div className={`circular-progress-container ${className}`}>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={isIndeterminate ? undefined : Math.round(clampedProgress)}
        aria-label="Loading progress"
        className="circular-progress"
        style={{
          width: size,
          height: size,
          fontSize: `${Math.max(10, size * 0.22)}px`,
          "--spinner-color": color,
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className={`circular-progress__svg${isIndeterminate ? " circular-progress__svg--indeterminate" : ""}`}
        >
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            style={{ color: trackColor }}
          />

          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={isIndeterminate ? circumference * 0.75 : strokeDashoffset}
            className={`circular-progress__arc${isIndeterminate ? " circular-progress__arc--indeterminate" : ""}`}
            style={{ color }}
          />
        </svg>

        {!isIndeterminate && showLabel && (
          <span className="circular-progress__label">
            {Math.round(clampedProgress)}%
          </span>
        )}
      </div>
      {message && (
        <p className="circular-progress__message" role="status" aria-live="polite">
          {message}
        </p>
      )}
    </div>
  );
}
