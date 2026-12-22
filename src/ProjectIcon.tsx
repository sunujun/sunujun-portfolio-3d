import { useId, type ReactNode } from 'react'

const shape =
  'M32 1C45.4 1 52.1 1 57.2 6.8S63 18.6 63 32 63 52.1 57.2 57.2 45.4 63 32 63 11.9 63 6.8 57.2 1 45.4 1 32 1 11.9 6.8 6.8 18.6 1 32 1Z'

type Artwork = {
  light: string
  dark: string
  ink: string
  glyph: ReactNode
}

const artwork: Record<string, Artwork> = {
  framepick: {
    light: '#ffffff',
    dark: '#e9e7ff',
    ink: '#5043ca',
    glyph: (
      <g transform="translate(8 8) scale(1.2)" fill="currentColor">
        <path d="M4 9Q4 3 10 3H36L29 11H13V26L4 35Z" />
        <path d="M36 5V31Q36 37 30 37H4L12 29H27V14Z" fill="#8b7bf3" />
        <path d="M16 15H25L16 24Z" />
      </g>
    ),
  },
  proofrun: {
    light: '#253658',
    dark: '#101622',
    ink: '#91bbff',
    glyph: (
      <g transform="translate(11 15) scale(1.24)" fill="currentColor">
        <path d="M1 15.6h7.4l4.1 6.1L26 2h7.6L16 28H9.2z" />
        <path d="M2.8 4h16.7l-4 5.8H0z" />
      </g>
    ),
  },
  fold: {
    light: '#f9f8ff',
    dark: '#d6cfff',
    ink: '#5946f5',
    glyph: (
      <g transform="translate(10 10) scale(1.22)">
        <path d="M3 10 20 1h13L16 10v25L3 28z" fill="#4536db" />
        <path d="M3 10h13L33 1H20z" fill="#9582ff" />
        <path d="M3 10h13v25L3 28z" fill="#6551ed" />
        <path d="M16 16 32 8v11l-16 8z" fill="currentColor" />
      </g>
    ),
  },
  conference: {
    light: '#444b42',
    dark: '#171b19',
    ink: '#beff57',
    glyph: (
      <g transform="rotate(-6 32 32)" strokeLinecap="round">
        <rect x="13" y="15" width="38" height="37" rx="7" fill="currentColor" />
        <path d="M14 26h36" stroke="#243120" strokeWidth="2.2" />
        <path d="M23 12v8m18-8v8" stroke="#243120" strokeWidth="6.6" />
        <path d="M23 12v8m18-8v8" stroke="#f1ffce" strokeWidth="3.4" />
        <path
          d="m24.4 38.6 5.1 5.1 10.6-11"
          fill="none"
          stroke="#243120"
          strokeWidth="4.1"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  works: {
    light: '#75b6ff',
    dark: '#5132e7',
    ink: '#3420aa',
    glyph: (
      <g transform="rotate(-7 32 32)">
        <path
          d="M39 23c9 0 15 5.3 15 13 0 4.4-1.9 7.6-5.2 10.1l.6 5-6.7-2.7c-1.3.3-2.5.4-3.7.4-9.2 0-15.6-5-15.6-12.8S30 23 39 23Z"
          fill="currentColor"
          opacity=".7"
          stroke="#c6ceff"
          strokeWidth="1.2"
        />
        <path
          d="M28 13.7c-10.7 0-18 6-18 14.6 0 5.2 2.6 9.1 7.1 11.9l-1.2 6.3 8.4-3.9c1.3.2 2.5.3 3.7.3 10.7 0 18-6 18-14.6s-7.3-14.6-18-14.6Z"
          fill="white"
        />
        <path d="M20 25.7h16M20 31.7h10" stroke="#5445db" strokeWidth="3.1" strokeLinecap="round" />
      </g>
    ),
  },
  beacon: {
    light: '#e7ff7c',
    dark: '#8ed51a',
    ink: '#233412',
    glyph: (
      <g fill="none" stroke="currentColor" strokeWidth="2.1">
        <ellipse cx="32" cy="46" rx="21" ry="7.4" opacity=".32" />
        <ellipse cx="32" cy="46" rx="12.7" ry="4.1" opacity=".64" />
        <path
          d="M32 10.7a13.8 13.8 0 0 0-13.8 13.8c0 9.3 11.9 20.7 12.4 21.2.8.8 2 .8 2.8 0 .5-.5 12.4-11.9 12.4-21.2A13.8 13.8 0 0 0 32 10.7Zm0 7.9a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"
          fill="currentColor"
          fillRule="evenodd"
          stroke="none"
        />
        <circle cx="32" cy="24.6" r="2.1" fill="white" stroke="none" />
        <path d="M13.7 31.5a20 20 0 0 1 0-14m36.6 0a20 20 0 0 1 0 14" opacity=".57" strokeLinecap="round" />
      </g>
    ),
  },
  haimdall: {
    light: '#ffc576',
    dark: '#ff6415',
    ink: '#8c360d',
    glyph: (
      <g strokeLinejoin="round">
        <path d="M12 39v-4a20 20 0 0 1 40 0v4Z" fill="#fff4d8" />
        <path
          d="M21 19.1 23.8 34m19.3-14.9L40.3 34"
          fill="none"
          stroke="#ee8b33"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M28.7 32 27 15.2q-.3-2.4 2-2.4h6q2.3 0 2 2.4L35.3 32Z"
          fill="#fff"
          stroke="#ffac4c"
          strokeWidth="1.7"
        />
        <path
          d="M12.5 37.5h39q3.5 0 3.5 3.5v2c0 2.9-12 5.3-23 5.3S9 45.9 9 43v-2q0-3.5 3.5-3.5Z"
          fill="currentColor"
        />
        <path d="M12 40.6h40" stroke="#ffcd78" strokeWidth="1.7" strokeLinecap="round" />
      </g>
    ),
  },
  jikgu: {
    light: '#8af6cd',
    dark: '#14ba96',
    ink: '#074a43',
    glyph: (
      <g transform="rotate(7 32 32)" strokeLinecap="round">
        <path d="M23 26v-5a9 9 0 0 1 18 0v5" fill="none" stroke="currentColor" strokeWidth="3.7" />
        <path
          d="M15.8 24.7q.3-3.3 3.6-3.3h25.2q3.3 0 3.6 3.3l2.3 20.5q.7 6-5.5 6H19q-6.2 0-5.5-6Z"
          fill="currentColor"
        />
        <path d="M24 29.3a8 8 0 0 0 16 0" fill="none" stroke="#96ffdb" strokeWidth="3.2" />
        <path d="m21 46.7 14.5-.1" stroke="#93fddd" strokeWidth="1.5" opacity=".42" />
      </g>
    ),
  },
  agents: {
    light: '#e7d7ff',
    dark: '#9872f5',
    ink: '#3c2179',
    glyph: (
      <>
        <path
          d="m21.2 25.4-10 9.1 10 9.1m20.7-15.5 7.2 6.4-10 9.1M34.8 20 26 49"
          stroke="currentColor"
          strokeWidth="4.6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M46.2 8.7c1.6 7.2 2.9 8.7 10 10-7.1 1.5-8.4 2.8-10 10-1.4-7.2-2.9-8.5-10-10 7.1-1.3 8.6-2.8 10-10Z"
          fill="white"
        />
      </>
    ),
  },
  moji: {
    light: '#ffad84',
    dark: '#fc5059',
    ink: '#611b35',
    glyph: (
      <g transform="rotate(-9 32 32)" fill="currentColor">
        <ellipse cx="22" cy="25" rx="3.8" ry="6.1" />
        <path
          d="M36.9 26.8q5-7 10.3-.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path d="M16.7 34.7q15.7 5.6 30.6-.6C45.7 44.8 39 50 32 50c-8.1 0-13.4-5.1-15.3-15.3Z" />
        <path d="M24.8 47.8c4.1-5 10.6-5.7 15.1-.4-4.8 3.7-10.8 3.7-15.1.4Z" fill="#ff9aaa" />
        <path d="M12.8 31.1h4m30.2 0h4" stroke="#ffd5c6" strokeWidth="3.7" strokeLinecap="round" />
      </g>
    ),
  },
  mecute: {
    light: '#ffa9d5',
    dark: '#ec3682',
    ink: '#a61361',
    glyph: (
      <>
        <rect
          x="13.7"
          y="13.6"
          width="27.3"
          height="35.9"
          rx="6.3"
          transform="rotate(-15 27.4 31.6)"
          fill="currentColor"
          opacity=".7"
          stroke="#ffd2e5"
          strokeWidth="1.3"
        />
        <g transform="rotate(13 37 33)">
          <rect x="22.6" y="14.4" width="28.8" height="37.2" rx="6.8" fill="#fff5fa" />
          <path
            d="M37 42.5c-6.3-4.6-10.2-8.2-10.2-12.2 0-5.6 6.8-7.8 10.2-3.1 3.4-4.7 10.2-2.5 10.2 3.1 0 4-3.9 7.6-10.2 12.2Z"
            fill="#ee4283"
          />
        </g>
      </>
    ),
  },
}

export function ProjectIcon({ id }: { id: string }) {
  const key = useId()
  const { light, dark, ink, glyph } = Object.hasOwn(artwork, id) ? artwork[id] : artwork.works
  return (
    <svg aria-hidden="true" className="project-icon" width="60" height="60" viewBox="0 0 64 64" color={ink}>
      <defs>
        <linearGradient id={key + '-surface'} x1="0.25" y1="0" x2="0.75" y2="1">
          <stop stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={key + '-rim'} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="white" stopOpacity=".58" />
          <stop offset=".5" stopColor="white" stopOpacity=".1" />
          <stop offset="1" stopColor="black" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <path d={shape} fill={`url(#${key}-surface)`} stroke={`url(#${key}-rim)`} strokeWidth="1.3" />
      {glyph}
    </svg>
  )
}
