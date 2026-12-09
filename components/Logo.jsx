export default function Logo({ showName = true }) {
  return (
    <span className="brand">
      <svg
        className="brandLogo"
        viewBox="0 0 80 46"
        aria-hidden="true"
      >
        <path
          d="M4 37L16 22L28 32L40 7L52 30L63 18L76 37"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="7" r="4.5" />
      </svg>

      {showName ? (
        <span className="brandText">
          <strong>Amirmahdi</strong>
          <small>Moserzadeh</small>
        </span>
      ) : null}
    </span>
  );
}
