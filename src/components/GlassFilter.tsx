interface GlassFilterProps {
  id: string
  width: number
  height: number
}

/** How far in from the rim the glass bends, and how strongly, in pixels. */
const RIM = 9
const STRENGTH = 46

/**
 * SVG filter that bends whatever is behind a pill-shaped element, like the rim of a lens.
 * The map's red channel shifts pixels sideways and green shifts them vertically. Mid-grey
 * leaves them alone, so only the rim distorts.
 */
export function GlassFilter({ id, width, height }: GlassFilterProps) {
  const map = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient>
    <linearGradient id="y" x2="0" y2="1"><stop stop-color="#0f0"/><stop offset="1" stop-color="#000"/></linearGradient>
    <rect width="100%" height="100%" fill="url(#x)"/>
    <rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/>
    <rect x="${RIM}" y="${RIM}" width="${width - RIM * 2}" height="${height - RIM * 2}" rx="${height / 2 - RIM}" fill="#808000" style="filter:blur(${RIM / 2}px)"/>
  </svg>`

  return (
    <svg aria-hidden="true" className="absolute size-0">
      <filter
        id={id}
        x="0"
        y="0"
        width={width}
        height={height}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={`data:image/svg+xml,${encodeURIComponent(map)}`}
          x="0"
          y="0"
          width={width}
          height={height}
          result="map"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="map"
          scale={STRENGTH}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  )
}
