
function Hero() {
  return (
    <section className="hero" id="top">

      <div className="hero-inner">

        <div className="hero-copy">
          <p className="eyebrow">GREATEST GAME TO EVER EXIST</p>

          <h1 className="hero-title">THE CREASE</h1>

          <p className="hero-subtitle">
            BUILD YOUR LEGENDARY XI.
            <br />
            CHALLENGE THE WORLD.
          </p>

          <div className="hero-rule" aria-hidden="true" />

          <p className="hero-support">
            Pick your players. Plan your strategy.
            <br />
            Compete with the best. Become a legend.
          </p>

          <div className="hero-actions">

  <a className="btn btn-primary btn-hero" href="/build" id="build">
    Start Building Your XI
    <span aria-hidden="true">&rarr;</span>
  </a>
    <div className="ipl-availability">
  currently only available in IPL mode
</div>

  <a className="hero-how-link" href="#how-it-works">
    How It Works
    <span aria-hidden="true">↓</span>
  </a>

</div>
        </div>

        {/* Cricket mascot */}
        <div className="mascot-art" aria-hidden="true">
          <img src="/mascot.png" alt="" />
        </div>

      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <span className="scroll-mouse">
          <span className="scroll-dot" />
        </span>

        <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
          <path
            d="M1 1L7 7L13 1"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

    </section>
  )
}

export default Hero