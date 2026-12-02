export default function IntroIllustration() {
  return (
    <svg
      viewBox="0 0 360 300"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
      role="presentation"
    >
      {/* feather */}
      <path
        d="M252 120 C256 84 274 48 306 26 C300 62 288 96 260 124 Z"
        fill="#FFFFFF"
        stroke="#B8C4D3"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M254 118 C264 96 280 64 302 38"
        fill="none"
        stroke="#B8C4D3"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* phone */}
      <g transform="rotate(-3 155 180)">
        <rect
          x="96"
          y="74"
          width="116"
          height="196"
          rx="18"
          fill="#FFFFFF"
          stroke="#1D4ED8"
          strokeWidth="3"
        />
        <rect
          x="108"
          y="98"
          width="92"
          height="146"
          rx="8"
          fill="#F7FAFF"
          stroke="#D8E4F8"
          strokeWidth="1.6"
        />
        <rect x="136" y="254" width="36" height="4" rx="2" fill="#C9D8F2" />
        <rect x="118" y="112" width="72" height="30" rx="5" fill="#EAF1FE" />
        <rect x="118" y="152" width="72" height="8" rx="4" fill="#DCE8FB" />
        <rect x="118" y="168" width="54" height="8" rx="4" fill="#DCE8FB" />
        <rect x="118" y="184" width="64" height="8" rx="4" fill="#DCE8FB" />
        <rect x="118" y="208" width="72" height="22" rx="6" fill="#2F6BFF" />
      </g>

      {/* cat */}
      <g>
        <path
          d="M8 250 C-4 214 12 196 24 218"
          fill="none"
          stroke="#2F6BFF"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <ellipse cx="62" cy="270" rx="58" ry="34" fill="#2F6BFF" />
        <ellipse cx="64" cy="278" rx="31" ry="27" fill="#FFFFFF" />
        <rect x="44" y="262" width="22" height="7" rx="3.5" fill="#2F6BFF" />
        <rect x="50" y="278" width="18" height="7" rx="3.5" fill="#2F6BFF" />

        {/* ears */}
        <path d="M58 204 L48 176 L76 192 Z" fill="#2F6BFF" />
        <path d="M118 204 L128 176 L100 192 Z" fill="#2F6BFF" />
        <path d="M60 199 L55 184 L68 192 Z" fill="#F3B4C1" />
        <path d="M116 199 L121 184 L108 192 Z" fill="#F3B4C1" />

        {/* head */}
        <circle
          cx="88"
          cy="222"
          r="32"
          fill="#FFFFFF"
          stroke="#1D4ED8"
          strokeWidth="2.6"
        />
        <circle cx="77" cy="219" r="4.6" fill="#14233C" />
        <circle cx="99" cy="219" r="4.6" fill="#14233C" />
        <circle cx="78.6" cy="217.4" r="1.6" fill="#FFFFFF" />
        <circle cx="100.6" cy="217.4" r="1.6" fill="#FFFFFF" />
        <path d="M88 228 l-4.5 -3.5 h9 Z" fill="#F0A6B4" />
        <path
          d="M88 231 c0 4 -5 5 -7 2 M88 231 c0 4 5 5 7 2"
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M52 218 h12 M52 226 h11 M124 218 h-12 M124 226 h-11"
          stroke="#9AA8BA"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* dark message bubble */}
      <g>
        <path
          d="M196 176 h104 a9 9 0 0 1 9 9 v30 a9 9 0 0 1 -9 9 h-58 l-16 15 v-15 h-30 a9 9 0 0 1 -9 -9 v-30 a9 9 0 0 1 9 -9 Z"
          fill="#2B3546"
        />
        <circle cx="216" cy="200" r="5.5" fill="#FFFFFF" />
        <circle cx="238" cy="200" r="5.5" fill="#FFFFFF" />
        <circle cx="260" cy="200" r="5.5" fill="#FFFFFF" />
        <circle cx="282" cy="200" r="5.5" fill="#FFFFFF" />
        <circle cx="298" cy="200" r="2.6" fill="#FFFFFF" opacity="0.75" />
      </g>

      {/* light message bubble */}
      <g>
        <path
          d="M22 26 h128 a10 10 0 0 1 10 10 v34 a10 10 0 0 1 -10 10 H62 l-16 16 v-16 H22 a10 10 0 0 1 -10 -10 V36 a10 10 0 0 1 10 -10 Z"
          fill="#FFFFFF"
          stroke="#1B3350"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle
          cx="40"
          cy="53"
          r="7"
          fill="#FFFFFF"
          stroke="#2F6BFF"
          strokeWidth="2.4"
        />
        <circle
          cx="66"
          cy="53"
          r="7"
          fill="#FFFFFF"
          stroke="#2F6BFF"
          strokeWidth="2.4"
        />
        <circle
          cx="92"
          cy="53"
          r="7"
          fill="#FFFFFF"
          stroke="#2F6BFF"
          strokeWidth="2.4"
        />
        <circle
          cx="118"
          cy="53"
          r="7"
          fill="#FFFFFF"
          stroke="#2F6BFF"
          strokeWidth="2.4"
        />
        <circle cx="140" cy="53" r="3.2" fill="#2F6BFF" />
      </g>
    </svg>
  );
}
