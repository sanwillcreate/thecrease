import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import HowItWorks from "./components/HowItWorks"
import Build from "./pages/Build"
import Leaderboard from "./pages/Leaderboard"
import About from "./pages/about"
import Footer from "./components/Footer"
import { Analytics } from "@vercel/analytics/react"

function App() {
  const path = window.location.pathname

  const isBuildPage = path === "/build"
  const isLeaderboardPage = path === "/leaderboard"
  const isaboutPage = path === "/about"

  if (isBuildPage) {
    return (
      <div className="page">
        <Navbar />
        <Build />
        <Footer />
        <Analytics />
      </div>
    )
  }

  if (isLeaderboardPage) {
    return (
      <div className="page">
        <Navbar />
        <Leaderboard />
        <Footer />
        <Analytics />
      </div>
    )
  }

  if (isaboutPage) {
    return (
      <div className="page">
        <Navbar />
        <About />
        <Footer />
        <Analytics />
      </div>
    )
  }

  return (
    <div className="page">
      <Navbar />

      <main>
        <Hero />
        <HowItWorks />
      </main>

      <Footer />
      <Analytics />
    </div>
  )
}

export default App