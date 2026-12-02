export default function EcoLogo({ size = 32, dark = false }) {
  return (
    <span className="eco-brand">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill={dark ? '#347855' : '#183E2C'}
        />
        <path
          d="M29.5 16.5A10 10 0 0 0 11.8 13.5"
          stroke="#BBDD91"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M26.8 17.2L30.2 17.5L30.5 14.1"
          stroke="#BBDD91"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 23.5A10 10 0 0 0 28.2 26.5"
          stroke={dark ? '#FFFFFF' : '#347855'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M13.2 22.8L9.8 22.5L9.5 25.9"
          stroke={dark ? '#FFFFFF' : '#347855'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 12.5C16.2 14.6 15.2 19.2 17.5 22.8C19.8 26.4 24.4 25 25.2 20.6C25.8 17 23.4 14.2 20 12.5Z"
          fill="#BBDD91"
        />
        <path
          d="M20 25.5V18.5M20 20.5L22.5 18.2"
          stroke="#183E2C"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="20" cy="17.8" r="1.3" fill="#183E2C" />
      </svg>
      <span className={`eco-wordmark ${dark ? 'eco-wordmark-dark' : ''}`}>
        Eco<span>Circuit</span>
      </span>
    </span>
  );
}
