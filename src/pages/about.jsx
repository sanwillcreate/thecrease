function About() {
  return (
    <div className="about-page">

      <header className="about-hero">
        <p className="about-eyebrow">
          THE CREASE · ABOUT
        </p>

        <h1>
          FOR THE LOVE
          <br />
          OF THE GAME.
        </h1>

        <p className="about-intro">
          The Crease is a place for cricket fans to build,
          debate and test their perfect XI.
        </p>
      </header>


      <main className="about-content">

        <section className="about-section">
          <div className="about-label">
            01 · THE IDEA
          </div>

          <div className="about-copy">
            <h2>
              Every fan thinks
              <br />
              they can build it better.
            </h2>

            <p>
              The Crease turns that argument into a game.
              Pick your players, balance your XI, cover your
              bowling requirements and see how your team stacks up.
            </p>

            <p>
              Right now, The Crease is built around IPL data and
              player performances. More modes and competitions
              will come with time.
            </p>
          </div>
        </section>


        <section className="about-section">
          <div className="about-label">
            02 · HOW IT WORKS
          </div>

          <div className="about-copy">
            <h2>
              Pick wisely.
              <br />
              Build boldly.
            </h2>

            <p>
              Choose eleven players from the player pool.
              Your selection is evaluated across batting,
              bowling and overall team strength.
            </p>

            <p>
              Once you're happy with your XI, lock it,
              give it a name and put it on the community leaderboard.
            </p>
          </div>
        </section>


        <section className="about-section about-founder">
          <div className="about-label">
            03 · THE PERSON BEHIND IT
          </div>

          <div className="about-copy">
            <h2>
              Built by
              <br />
              <span>Sanchit </span>
            </h2>

            <p>
              Hi i am sanchit.I'm a cricket fan and a developer who wanted to build something around the game I love.Build your xi,challenge your friends.
              always open to feedbacks.
              Report any bugs you find at  
            </p>
            <div className="about-socials">
  <a
    href="https://x.com/wadhwasanchit"
    target="_blank"
    rel="noopener noreferrer"
  >
    X / TWITTER ↗
  </a>

  <a
    href="https://www.linkedin.com/in/sanchit-wadhwa-5b8282285/"
    target="_blank"
    rel="noopener noreferrer"
  >
    LINKEDIN ↗
  </a>
</div>

            
          </div>
        </section>


        <section className="about-final">
          <p>
            FOR THE LOVE OF THE GAME.
          </p>

          <a href="/build">
            BUILD YOUR XI →
          </a>
        </section>

      </main>
    </div>
  )
}

export default About