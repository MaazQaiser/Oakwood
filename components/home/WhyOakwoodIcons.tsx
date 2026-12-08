function Ground() {
  return <ellipse cx="22" cy="37.5" rx="10" ry="1.7" fill="#002852" opacity="0.14" />;
}

function Tile({ fill }: { fill: string }) {
  return <rect width="44" height="44" rx="14" fill={fill} />;
}

/** Yellow AA disc with a raised face and a darker underside. */
export function IconAa3D() {
  return (
    <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
      <ellipse cx="23" cy="36" rx="12" ry="2" fill="#002852" opacity="0.16" />
      <circle cx="23.4" cy="24.6" r="14" fill="#C49600" />
      <circle cx="21" cy="21" r="14" fill="#FFD100" />
      <path
        d="M12.2 16.2a11 11 0 0 1 14.6-5.2"
        stroke="#FFF6C2"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="21" cy="21" r="14" fill="none" stroke="#1A1A1A" strokeWidth="1.35" />
      <text
        x="22.3"
        y="26.6"
        textAnchor="middle"
        fill="#8A6A00"
        fontSize="13"
        fontWeight="800"
        fontFamily="Arial Black, Arial, Helvetica, sans-serif"
        letterSpacing="-0.04em"
      >
        AA
      </text>
      <text
        x="21"
        y="25.4"
        textAnchor="middle"
        fill="#1A1A1A"
        fontSize="13"
        fontWeight="800"
        fontFamily="Arial Black, Arial, Helvetica, sans-serif"
        letterSpacing="-0.04em"
      >
        AA
      </text>
    </svg>
  );
}

export function IconWarranty3D() {
  return (
    <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
      <Tile fill="#E6F4FB" />
      <Ground />
      <path
        d="M22 11.2 31.2 15v8.6c0 5.4-3.8 8.8-9.2 10.6-5.4-1.8-9.2-5.2-9.2-10.6V15L22 11.2Z"
        fill="#04375F"
        transform="translate(1.7 2.4)"
      />
      <path d="M22 9.4 31.2 13.2v8.6c0 5.4-3.8 8.8-9.2 10.6-5.4-1.8-9.2-5.2-9.2-10.6v-8.6L22 9.4Z" fill="#0061A2" />
      <path d="M22 9.4 31.2 13.2 22 16.4 12.8 13.2Z" fill="#7EC8EE" />
      <text
        x="22"
        y="25.2"
        textAnchor="middle"
        fill="#fff"
        fontSize="12"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        6
      </text>
    </svg>
  );
}

export function IconFees3D() {
  return (
    <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
      <Tile fill="#E6F4FB" />
      <Ground />
      <text
        x="23.4"
        y="29.4"
        textAnchor="middle"
        fill="#04375F"
        fontSize="18"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        £
      </text>
      <text
        x="21.6"
        y="27.2"
        textAnchor="middle"
        fill="#0061A2"
        fontSize="18"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        £
      </text>
    </svg>
  );
}

export function IconWorkshop3D() {
  return (
    <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
      <Tile fill="#E6F4FB" />
      <Ground />
      <path d="M13 22.2 22 14.2 31 22.2V32.2H13Z" fill="#04375F" transform="translate(1.6 2.3)" />
      <path d="M13 20.2 22 12.2 31 20.2V30.2H13Z" fill="#0061A2" />
      <path d="M13 20.2 22 12.2 31 20.2 22 16.6Z" fill="#7EC8EE" />
      <path d="M19.2 30.2V24.4h5.6v5.8" fill="#E6F4FB" />
    </svg>
  );
}

export function IconService3D() {
  return (
    <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
      <Tile fill="#E6F4FB" />
      <Ground />
      <g fill="#04375F" transform="translate(1.6 2.3)">
        <path d="M10 18.4h12v5.2H10z" />
        <path d="M32.9 16.9 31.3 15.2 29.3 14.2 27.1 13.8 24.9 14.1 22.9 15.1 21.2 16.7 20.2 18.7 19.8 20.9 20.1 23.1 21.1 25.1 22.7 26.8 24.7 27.8 26.9 28.2 29.1 27.9 31.1 26.9 32.8 25.3 29.7 22.9 29 23.6 28.1 24.1 27.1 24.3 26 24.2 25.1 23.7 24.4 23 23.9 22.1 23.7 21.1 23.8 20 24.3 19.1 25 18.4 25.9 17.9 26.9 17.7 28 17.8 28.9 18.3 29.6 19Z" />
      </g>
      <path d="M10 18.4h12v5.2H10z" fill="#0061A2" />
      <path d="M32.9 16.9 31.3 15.2 29.3 14.2 27.1 13.8 24.9 14.1 22.9 15.1 21.2 16.7 20.2 18.7 19.8 20.9 20.1 23.1 21.1 25.1 22.7 26.8 24.7 27.8 26.9 28.2 29.1 27.9 31.1 26.9 32.8 25.3 29.7 22.9 29 23.6 28.1 24.1 27.1 24.3 26 24.2 25.1 23.7 24.4 23 23.9 22.1 23.7 21.1 23.8 20 24.3 19.1 25 18.4 25.9 17.9 26.9 17.7 28 17.8 28.9 18.3 29.6 19Z" fill="#3AA0D8" />
      <path d="M10.6 19h8" stroke="#7EC8EE" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function IconZero3D() {
  return (
    <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
      <Tile fill="#E7F3C4" />
      <Ground />
      <text
        x="23.5"
        y="28.6"
        textAnchor="middle"
        fill="#00152C"
        fontSize="15"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        0%
      </text>
      <text
        x="21.6"
        y="26.6"
        textAnchor="middle"
        fill="#002852"
        fontSize="15"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        0%
      </text>
    </svg>
  );
}

export function IconHours3D() {
  return (
    <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
      <Tile fill="#E6F4FB" />
      <Ground />
      <circle cx="23.6" cy="24.4" r="9" fill="#04375F" />
      <circle cx="22" cy="22" r="9" fill="#0061A2" />
      <circle cx="22" cy="22" r="7.1" fill="#F4FBFF" />
      <path d="M22 22V16.6" stroke="#0061A2" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M22 22h4.2" stroke="#04375F" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="22" cy="22" r="1.15" fill="#0061A2" />
    </svg>
  );
}
