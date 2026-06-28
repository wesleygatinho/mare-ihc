// Divisória decorativa de ondas em SVG.
export default function Wave({ className = '', fill = '#f8f9fa', flip = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={flip ? { transform: 'rotate(180deg)' } : undefined}
      aria-hidden="true"
    >
      <path
        fill={fill}
        d="M0,64 C240,112 480,16 720,40 C960,64 1200,120 1440,72 L1440,120 L0,120 Z"
      />
    </svg>
  )
}
