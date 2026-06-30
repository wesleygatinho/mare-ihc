// Divisória de onda em SVG entre seções. Reaproveita o traçado do Wave existente,
// com opção de camada animada (parallax horizontal infinito).
export default function WaveDivider({
  fill = '#f8f9fa',
  flip = false,
  animado = false,
  className = '',
}) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-[0] ${className}`}
      style={flip ? { transform: 'rotate(180deg)' } : undefined}
      aria-hidden="true"
    >
      {animado ? (
        <svg
          className="h-[80px] w-[200%] animate-onda-lenta sm:h-[110px]"
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill={fill}
            d="M0,64 C240,112 480,16 720,40 C960,64 1200,120 1440,72 C1680,24 1920,16 2160,40 C2400,64 2640,112 2880,72 L2880,120 L0,120 Z"
          />
        </svg>
      ) : (
        <svg
          className="h-[60px] w-full sm:h-[90px]"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill={fill}
            d="M0,64 C240,112 480,16 720,40 C960,64 1200,120 1440,72 L1440,120 L0,120 Z"
          />
        </svg>
      )}
    </div>
  )
}
