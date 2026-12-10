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

export function GemArt() {
  return (
    <svg className="gem-art" viewBox="-140 -140 280 280" aria-hidden="true">
      <circle className="gem-halo" r="132" />
      <circle className="gem-orbit" r="118" />
      <g className="gem">
        <circle className="gem-body" r="100" />
        {KITES.map((d, index) => (
          <path key={d} className={index % 2 ? 'facet-a' : 'facet-b'} d={d} />
        ))}
        {STARS.map((d) => (
          <path key={d} className="facet-c" d={d} />
        ))}
        <path className="facet-table" d={TABLE} />
        <path className="gem-lines" d={[TABLE, ...STARS, ...KITES, GIRDLE].join('')} />
      </g>
      <path className="gem-spark" d={SPARK} transform="translate(96 -96)" />
      <path className="gem-spark" d={SPARK} transform="translate(-104 82) scale(.6)" />
    </svg>
  )
}

export function GiftArt() {
  return (
    <svg className="line-art" viewBox="0 0 240 200" aria-hidden="true">
      <path d="M52 98h136v80a4 4 0 0 1-4 4H56a4 4 0 0 1-4-4zM44 74h152v24H44zM112 74v108M128 74v108M120 74c-12-26-42-36-48-20-4 12 20 20 48 20zM120 74c12-26 42-36 48-20 4 12-20 20-48 20zM120 74l-16 24M120 74l16 24" />
      <path className="line-art-soft" d="M64 120h28M64 132h18M148 150h24M154 162h18" />
      <path className="line-art-spark" d="M196 34c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9zM34 44c.8 4.5 2.2 6 7 7-4.8 1-6.2 2.5-7 7-.8-4.5-2.2-6-7-7 4.8-1 6.2-2.5 7-7z" />
    </svg>
  )
}

export function RingSizeArt() {
  return (
    <svg className="line-art ring-art" viewBox="0 0 220 220" aria-hidden="true">
      <circle cx="110" cy="118" r="74" />
      <circle cx="110" cy="118" r="60" />
      <path d="M96 58l-8-18 12-14h20l12 14-8 18M88 40h44M110 26v14" />
      <path className="ring-measure" d="M50 118h120M50 110v16M170 110v16" />
    </svg>
  )
}
