const TABLE = 'M19.9 -48L48 -19.9L48 19.9L19.9 48L-19.9 48L-48 19.9L-48 -19.9L-19.9 -48Z'
const STARS = [
  'M19.9 -48L52.3 -52.3L48 -19.9Z',
  'M48 -19.9L74 0L48 19.9Z',
  'M48 19.9L52.3 52.3L19.9 48Z',
  'M19.9 48L0 74L-19.9 48Z',
  'M-19.9 48L-52.3 52.3L-48 19.9Z',
  'M-48 19.9L-74 0L-48 -19.9Z',
  'M-48 -19.9L-52.3 -52.3L-19.9 -48Z',
  'M-19.9 -48L0 -74L19.9 -48Z',
]
const KITES = [
  'M19.9 -48L52.3 -52.3L38.3 -92.4L0 -74Z',
  'M48 -19.9L74 0L92.4 -38.3L52.3 -52.3Z',
  'M48 19.9L52.3 52.3L92.4 38.3L74 0Z',
  'M19.9 48L0 74L38.3 92.4L52.3 52.3Z',
  'M-19.9 48L-52.3 52.3L-38.3 92.4L0 74Z',
  'M-48 19.9L-74 0L-92.4 38.3L-52.3 52.3Z',
  'M-48 -19.9L-52.3 -52.3L-92.4 -38.3L-74 0Z',
  'M-19.9 -48L0 -74L-38.3 -92.4L-52.3 -52.3Z',
]
const GIRDLE = 'M0 -74L0 -100M52.3 -52.3L70.7 -70.7M74 0L100 0M52.3 52.3L70.7 70.7M0 74L0 100M-52.3 52.3L-70.7 70.7M-74 0L-100 0M-52.3 -52.3L-70.7 -70.7'
const SPARK = 'M0 -13c1.2 8 3.6 10.6 13 13-9.4 2.4-11.8 5-13 13-1.2-8-3.6-10.6-13-13 9.4-2.4 11.8-5 13-13z'

const white = (share: number) => `color-mix(in srgb, #fff ${share}%, var(--bg))`
const gold = (share: number) => `color-mix(in srgb, currentColor ${share}%, ${white(70)})`

export function GemArt() {
  return (
    <svg className="gem-art" viewBox="-140 -140 280 280" fill="none" stroke="currentColor" aria-hidden="true">
      <circle r="132" strokeWidth=".8" strokeDasharray=".5 5" strokeLinecap="round" />
      <circle r="118" strokeWidth=".5" opacity=".7" />
      <g className="gem" stroke="none">
        <circle r="100" style={{ fill: white(70) }} />
        <g style={{ fill: white(88) }}>
          {KITES.filter((_, index) => index % 2 === 0).map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g style={{ fill: gold(30) }}>
          {KITES.filter((_, index) => index % 2).map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <path d={STARS.join('')} style={{ fill: gold(42) }} />
        <path d={TABLE} style={{ fill: white(94) }} />
        <path d={[TABLE, ...STARS, ...KITES, GIRDLE].join('')} stroke="currentColor" strokeWidth=".7" strokeLinejoin="round" fill="none" />
      </g>
      <path d={SPARK} fill="currentColor" stroke="none" transform="translate(96 -96)" />
      <path d={SPARK} fill="currentColor" stroke="none" transform="translate(-104 82) scale(.6)" />
    </svg>
  )
}

export function GiftArt() {
  return (
    <svg className="line-art" viewBox="0 0 240 200" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M52 98h136v80a4 4 0 0 1-4 4H56a4 4 0 0 1-4-4zM44 74h152v24H44zM112 74v108M128 74v108M120 74c-12-26-42-36-48-20-4 12 20 20 48 20zM120 74c12-26 42-36 48-20 4 12-20 20-48 20zM120 74l-16 24M120 74l16 24" />
      <path d="M64 120h28M64 132h18M148 150h24M154 162h18" opacity=".5" />
      <path d="M196 34c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9zM34 44c.8 4.5 2.2 6 7 7-4.8 1-6.2 2.5-7 7-.8-4.5-2.2-6-7-7 4.8-1 6.2-2.5 7-7z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function RingSizeArt() {
  return (
    <svg className="line-art ring-art" viewBox="0 0 220 220" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="110" cy="118" r="74" />
      <circle cx="110" cy="118" r="60" />
      <path d="M96 58l-8-18 12-14h20l12 14-8 18M88 40h44M110 26v14" />
      <path d="M50 118h120M50 110v16M170 110v16" strokeDasharray="3 4" />
    </svg>
  )
}
