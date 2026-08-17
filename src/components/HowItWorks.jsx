function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="how-inner">

        <div className="how-heading">
          <p className="section-eyebrow">THE GAME</p>

          <h2>
            BUILD SMART.
            <br />
            PLAY BOLD.
          </h2>

          <p className="how-intro">
            Every player has a power. Every decision matters.
            Build an XI that can do more than just look good on paper.
          </p>
        </div>

        <div className="steps">

          <div className="step">
            <span className="step-number">01</span>

            <h3>CHOOSE YOUR PLAYERS</h3>

            <p>
              Pick from a world of cricket's greatest players.
              Their numbers define their power.
            </p>
          </div>

          <div className="step">
            <span className="step-number">02</span>

            <h3>BUILD YOUR XI</h3>

            <p>
              Balance batting and bowling while making sure
              your XI can complete the full 20 overs.
            </p>
          </div>

          <div className="step">
            <span className="step-number">03</span>

            <h3>CHALLENGE A FRIEND</h3>

            <p>
              Think you've built the ultimate XI?
              Share The Crease with a friend and see
              who can assemble the stronger team.
            </p>

            <span className="coming-soon">
              REAL-TIME MULTIPLAYER — COMING SOON
            </span>
          </div>

        </div>

        <div className="how-cta">
          <a className="btn btn-primary" href="/build">
            BUILD YOUR XI
            <span aria-hidden="true">→</span>
          </a>
        </div>

      </div>
    </section>
  )
}

export default HowItWorks