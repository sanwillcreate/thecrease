import { useEffect, useState } from "react"
import { supabase } from "../lib/supabase"

function Leaderboard() {
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function loadLeaderboard() {
      const { data, error } = await supabase
        .from("teams")
        .select(
          "id, team_name, team_power, batting_power, bowling_power, rating, created_at"
        )
        .order("team_power", { ascending: false })

      if (error) {
        console.error("Leaderboard error:", error)
        setError("Couldn't load the leaderboard.")
        setLoading(false)
        return
      }

      setTeams(data || [])
      setLoading(false)
    }

    loadLeaderboard()
  }, [])

  return (
    <div className="leaderboard-page">

      <header className="leaderboard-header">
        <div>
          <p className="leaderboard-eyebrow">
            THE CREASE · COMMUNITY
          </p>

          <h1>LEADERBOARD</h1>

          <p className="leaderboard-subtitle">
            THE STRONGEST XIs BUILT BY THE COMMUNITY.
          </p>
        </div>

        <div className="leaderboard-mode">
          <span>MODE</span>
          <strong>IPL</strong>
        </div>
      </header>

      <main className="leaderboard-content">

        <div className="leaderboard-intro">
          <span>RANKED BY TEAM POWER</span>
          <span>{teams.length} XIs SUBMITTED</span>
        </div>

        {loading ? (
          <div className="leaderboard-message">
            LOADING THE CREASE...
          </div>
        ) : error ? (
          <div className="leaderboard-message">
            {error}
          </div>
        ) : teams.length === 0 ? (
          <div className="leaderboard-empty">
            <h2>NO XIs YET.</h2>
            <p>
              Build the first legendary XI and claim the top spot.
            </p>

            <a href="/build" className="leaderboard-cta">
              BUILD YOUR XI →
            </a>
          </div>
        ) : (
          <div className="leaderboard-table">

            <div className="leaderboard-table-head">
              <span>RANK</span>
              <span>XI</span>
              <span>BATTING</span>
              <span>BOWLING</span>
              <span>POWER</span>
              <span>RATING</span>
            </div>

            {teams.map((team, index) => (
              <div
                className={`leaderboard-row ${
                  index === 0 ? "leaderboard-row-top" : ""
                }`}
                key={team.id}
              >

                <div className="leaderboard-rank">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="leaderboard-team">
                  <strong>{team.team_name}</strong>

                  <span>
                    {new Date(team.created_at).toLocaleDateString(
                      "en-IN",
                      {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </span>
                </div>

                <div className="leaderboard-stat">
                  {Number(team.batting_power).toFixed(2)}
                </div>

                <div className="leaderboard-stat">
                  {Number(team.bowling_power).toFixed(2)}
                </div>

                <div className="leaderboard-power">
                  {Number(team.team_power).toFixed(2)}
                </div>

                <div className="leaderboard-rating">
                  {team.rating}
                </div>

              </div>
            ))}

          </div>
        )}

      </main>
    </div>
  )
}

export default Leaderboard