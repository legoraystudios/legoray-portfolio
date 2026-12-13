import astronaut from '../assets/astronaut.webp'
import { orbit } from '../data/site'

const RADIUS = 219
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function Portrait() {
  return (
    <div className="group relative mx-auto aspect-square w-full max-w-[38rem] overflow-hidden rounded-full bg-accent">
      {/* Decorative: the same tools are listed as text in the Stack section. */}
      <svg
        viewBox="0 0 500 500"
        aria-hidden="true"
        className="absolute inset-0 size-full animate-orbit group-hover:[animation-play-state:paused] motion-reduce:animate-none"
      >
        <path
          id="orbit-path"
          fill="none"
          d={`M250 ${250 - RADIUS} a${RADIUS} ${RADIUS} 0 1 1 0 ${RADIUS * 2} a${RADIUS} ${RADIUS} 0 1 1 0 ${-RADIUS * 2}`}
        />
        <text className="fill-white font-display text-[25px] font-bold">
          <textPath href="#orbit-path" textLength={CIRCUMFERENCE - 10} lengthAdjust="spacing">
            {orbit.map((tool) => (
              <tspan key={tool}>
                {tool}
                <tspan className="fill-accent-pale"> ● </tspan>
              </tspan>
            ))}
          </textPath>
        </text>
      </svg>
      <img
        src={astronaut}
        alt="Illustration of an astronaut sitting in space, typing on a laptop"
        width={768}
        height={768}
        className="absolute inset-[10.5%] size-[79%] rounded-full border-6 border-ground"
      />
    </div>
  )
}
