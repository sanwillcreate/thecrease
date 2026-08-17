import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";



function Navbar() {
  const [teamCount, setTeamCount] = useState(0);

  const [showCallout, setShowCallout] = useState(true);

useEffect(() => {
  const getTeamCount = async () => {
    const { count, error } = await supabase
      .from("teams")
      .select("*", { count: "exact", head: true });

    if (!error) {
      setTeamCount(count || 0);
    }
  };

  getTeamCount();
}, []);

useEffect(() => {
  const timer = setTimeout(() => {
    setShowCallout(false)
  }, 2000)

  return () => clearTimeout(timer)
}, [])

  return (
    <header className="navbar">
      <a className="brand" href="/">
        <img
          src="/creaselogo.png"
          alt="The Crease"
          className="brand-logo"
        />
      </a>

      <nav className="nav-links" aria-label="Primary">
       <div className="leaderboard-nav-wrap">
  <a href="/leaderboard">Leaderboard</a>

  <div
  className={`leaderboard-callout ${
    showCallout ? "leaderboard-callout-visible" : "leaderboard-callout-hidden"
  }`}
>
  <span className="leaderboard-callout-count">
    {teamCount} XI{teamCount !== 1 ? "S" : ""} BUILT
  </span>

  <span className="leaderboard-callout-text">
    Build yours and see where you rank →
  </span>
</div>
</div>
        <a href="/about">About</a>
      </nav>

      
    </header>
  )
}



export default Navbar
