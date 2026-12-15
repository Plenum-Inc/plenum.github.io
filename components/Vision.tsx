function Amoeba({ tone }: { tone: 'warm' | 'cool' }) {
  return (
    <svg className={`amoeba ${tone}`} viewBox="0 0 500 500" aria-hidden="true">
      <defs>
        <radialGradient id={tone} cx="34%" cy="30%" r="75%">
          <stop stopColor="var(--light)" />
          <stop offset=".68" stopColor="var(--middle)" />
          <stop offset="1" stopColor="var(--edge)" />
        </radialGradient>
      </defs>
      <path fill={`url(#${tone})`} d="M250 48 C350 8 492 106 442 224 S466 415 323 448 S208 346 110 356 S5 170 95 162 S150 88 250 48Z" />
    </svg>
  );
}

function Glint({ corner }: { corner: 'top-right' | 'bottom-left' | 'top-left' | 'bottom-right' }) {
  return (
    <svg className={`glint ${corner}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C13.5 9 15 10.5 24 12C15 13.5 13.5 15 12 24C10.5 15 9 13.5 0 12C9 10.5 10.5 9 12 0Z" />
    </svg>
  );
}

export default function Vision() {
  return (
    <section id="vision" className="vision-section" aria-labelledby="vision-title" lang="en">
      <Amoeba tone="warm" />
      <Amoeba tone="cool" />
      <div className="section-shell vision-content">
        <h1 id="vision-title" className="vision-title">
          Reimagining the <span className="physical">physical</span>,<br />
          leveraging the <span className="digital">digital</span>
        </h1>
        <p className="vision-description">
          We build products that <strong className="spark">
            spark
            <Glint corner="top-right" />
            <Glint corner="bottom-left" />
            <Glint corner="top-left" />
            <Glint corner="bottom-right" />
          </strong> everyday wonder.
        </p>
      </div>
    </section>
  );
}
