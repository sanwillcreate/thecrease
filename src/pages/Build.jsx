import { useEffect, useMemo, useState } from "react"
import { supabase } from "../lib/supabase"
const lockSound = new Audio("/sounds/lock-xi.mp3")
const playerAliases = {
  // Existing
  "RG Sharma": "Rohit Sharma",
  "V Kohli": "Virat Kohli",
  "SP Narine": "Sunil Narine",
  "CH Gayle": "Chris Gayle",
  "B Kumar": "Bhuvneshwar Kumar",
  "JJ Bumrah": "Jasprit Bumrah",
  "RA Jadeja": "Ravindra Jadeja",
  "HH Pandya": "Hardik Pandya",
  "KL Rahul": "KL Rahul",
  "GJ Maxwell": "Glenn Maxwell",
  "AB de Villiers": "AB de Villiers",
  "AD Russell": "Andre Russell",
  "SA Yadav": "Suryakumar Yadav",
  "JC Buttler": "Jos Buttler",
  "TM Head": "Travis Head",
  "Rashid Khan": "Rashid Khan",
  "KA Pollard": "Kieron Pollard",

  // Indian batters / wicketkeepers
  "YBK Jaiswal": "Yashasvi Jaiswal",
  "RD Gaikwad": "Ruturaj Gaikwad",
  "Shubman Gill": "Shubman Gill",
  "SS Iyer": "Shreyas Iyer",
  "SV Samson": "Sanju Samson",
  "RR Pant": "Rishabh Pant",
  "Ishan Kishan": "Ishan Kishan",
  "JC Buttler": "Jos Buttler",
  "JM Bairstow": "Jonny Bairstow",
  "N Rana": "Nitish Rana",
  "RM Ghosh": "Richa Ghosh",
  "H Klaasen": "Heinrich Klaasen",
  "D Padikkal": "Devdutt Padikkal",
  "P Shaw": "Prithvi Shaw",
  "A Rahane": "Ajinkya Rahane",
  "M Agarwal": "Mayank Agarwal",
  "V Iyer": "Venkatesh Iyer",
  "Tilak Varma": "Tilak Varma",
  "Rinku Singh": "Rinku Singh",
  "Abhishek Sharma": "Abhishek Sharma",
  "N Wadhera": "Nehal Wadhera",
  "Ayush Badoni": "Ayush Badoni",
  "Dhruv Jurel": "Dhruv Jurel",
  "KS Bharat": "KS Bharat",
  "Jitesh Sharma": "Jitesh Sharma",
  "Prabhsimran Singh": "Prabhsimran Singh",
  "Anuj Rawat": "Anuj Rawat",
  "Rahmanullah Gurbaz": "Rahmanullah Gurbaz",
  "WK Saha": "Wriddhiman Saha",

  // Indian all-rounders
  "RA Jadeja": "Ravindra Jadeja",
  "HH Pandya": "Hardik Pandya",
  "KH Pandya": "Krunal Pandya",
  "R Ashwin": "Ravichandran Ashwin",
  "AR Patel": "Axar Patel",
  "Shivam Dube": "Shivam Dube",
  "R Sai Kishore": "R Sai Kishore",
  "Washington Sundar": "Washington Sundar",
  "Nithish Kumar Reddy": "Nitish Kumar Reddy",
  "RK Singh": "Rinku Singh",
  "Harpreet Brar": "Harpreet Brar",
  "Shahrukh Khan": "Shahrukh Khan",
  "Abdul Samad": "Abdul Samad",
  "Riyan Parag": "Riyan Parag",
  "Ramandeep Singh": "Ramandeep Singh",
  "Vijay Shankar": "Vijay Shankar",
  "Shahbaz Ahmed": "Shahbaz Ahmed",
  "R Sai Kishore": "Sai Kishore",

  // Indian fast bowlers
  "JJ Bumrah": "Jasprit Bumrah",
  "Mohammed Shami": "Mohammed Shami",
  "M Siraj": "Mohammed Siraj",
  "Arshdeep Singh": "Arshdeep Singh",
  "Avesh Khan": "Avesh Khan",
  "Mukesh Kumar": "Mukesh Kumar",
  "Khaleel Ahmed": "Khaleel Ahmed",
  "T Natarajan": "T Natarajan",
  "Umran Malik": "Umran Malik",
  "Mohsin Khan": "Mohsin Khan",
  "Mayank Yadav": "Mayank Yadav",
  "Yash Dayal": "Yash Dayal",
  "Harshit Rana": "Harshit Rana",
  "Vaibhav Arora": "Vaibhav Arora",
  "Akash Deep": "Akash Deep",
  "Mukesh Choudhary": "Mukesh Choudhary",
  "Chetan Sakariya": "Chetan Sakariya",
  "Kartik Tyagi": "Kartik Tyagi",
  "Tushar Deshpande": "Tushar Deshpande",
  "Deepak Chahar": "Deepak Chahar",
  "Rahul Chahar": "Rahul Chahar",
  "Prasidh Krishna": "Prasidh Krishna",
  "Mohammed Shami": "Mohammed Shami",
  "Navdeep Saini": "Navdeep Saini",
  "Sandeep Sharma": "Sandeep Sharma",
  "Bhuvneshwar Kumar": "Bhuvneshwar Kumar",
  "Ishant Sharma": "Ishant Sharma",

  // Indian spinners
  "YS Chahal": "Yuzvendra Chahal",
  "Kuldeep Yadav": "Kuldeep Yadav",
  "R Ashwin": "Ravichandran Ashwin",
  "AR Patel": "Axar Patel",
  "Varun Chakravarthy": "Varun Chakravarthy",
  "R Sai Kishore": "Sai Kishore",
  "Mayank Markande": "Mayank Markande",
  "Shahbaz Ahmed": "Shahbaz Ahmed",
  "Suyash Sharma": "Suyash Sharma",
  "Murugan Ashwin": "Murugan Ashwin",
  "Piyush Chawla": "Piyush Chawla",
  "Amit Mishra": "Amit Mishra",
  "Shreyas Gopal": "Shreyas Gopal",

  // Overseas batters
  "DA Warner": "David Warner",
  "F du Plessis": "Faf du Plessis",
  "DP Conway": "Devon Conway",
  "MR Marsh": "Mitchell Marsh",
  "GJ Maxwell": "Glenn Maxwell",
  "TM Head": "Travis Head",
  "JH Bairstow": "Jonny Bairstow",
  "JM Bairstow": "Jonny Bairstow",
  "HC Brook": "Harry Brook",
  "JR Salt": "Phil Salt",
  "PD Salt": "Phil Salt",
  "Q de Kock": "Quinton de Kock",
  "DA Miller": "David Miller",
  "TH David": "Tim David",
  "SA Rutherford": "Sherfane Rutherford",
  "Fakhar Zaman": "Fakhar Zaman",
  "Rachin Ravindra": "Rachin Ravindra",
  "D Conway": "Devon Conway",
  "GD Phillips": "Glenn Phillips",
  "C Munro": "Colin Munro",
  "E Lewis": "Evin Lewis",
  "AJ Finch": "Aaron Finch",
  "JP Duminy": "JP Duminy",
  "AB de Villiers": "AB de Villiers",

  // Overseas all-rounders
  "MR Marsh": "Mitchell Marsh",
  "AD Russell": "Andre Russell",
  "SM Curran": "Sam Curran",
  "LS Livingstone": "Liam Livingstone",
  "M Jansen": "Marco Jansen",
  "MA Starc": "Mitchell Starc",
  "MJ Santner": "Mitchell Santner",
  "Moeen Ali": "Moeen Ali",
  "M M Ali": "Moeen Ali",
  "Sikandar Raza": "Sikandar Raza",
  "R Shepherd": "Romario Shepherd",
  "Azmatullah Omarzai": "Azmatullah Omarzai",
  "M Bracewell": "Michael Bracewell",
  "JDS Neesham": "Jimmy Neesham",
  "DJ Bravo": "Dwayne Bravo",
  "SR Watson": "Shane Watson",
  "JP Faulkner": "James Faulkner",
  "MC Henriques": "Moises Henriques",
  "DR Smith": "Dwayne Smith",

  // Overseas fast bowlers
  "MA Starc": "Mitchell Starc",
  "JR Hazlewood": "Josh Hazlewood",
  "PJ Cummins": "Pat Cummins",
  "NT Ellis": "Nathan Ellis",
  "LS Ferguson": "Lockie Ferguson",
  "TA Boult": "Trent Boult",
  "T Boult": "Trent Boult",
  "MR Henry": "Matt Henry",
  "L Ngidi": "Lungi Ngidi",
  "KA Pollard": "Kieron Pollard",
  "K Rabada": "Kagiso Rabada",
  "K Rabada": "Kagiso Rabada",
  "A Nortje": "Anrich Nortje",
  "M Wood": "Mark Wood",
  "J Archer": "Jofra Archer",
  "RJ Gleeson": "Richard Gleeson",
  "G Coetzee": "Gerald Coetzee",
  "N Thushara": "Nuwan Thushara",
  "D Madushanka": "Dilshan Madushanka",
  "M Pathirana": "Matheesha Pathirana",
  "D Chameera": "Dushmantha Chameera",
  "OC McCoy": "Obed McCoy",
  "A Joseph": "Alzarri Joseph",
  "R Shepherd": "Romario Shepherd",

  // Overseas spinners
  "SP Narine": "Sunil Narine",
  "Rashid Khan": "Rashid Khan",
  "A Zampa": "Adam Zampa",
  "M Santner": "Mitchell Santner",
  "A Markram": "Aiden Markram",
  "K Maharaj": "Keshav Maharaj",
  "Noor Ahmad": "Noor Ahmad",
  "Mujeeb Ur Rahman": "Mujeeb Ur Rahman",
  "Tabraiz Shamsi": "Tabraiz Shamsi",
  "Imran Tahir": "Imran Tahir",

  // Popular current / recent IPL names
  "S Dube": "Shivam Dube",
  "R Parag": "Riyan Parag",
  "Nithish Reddy": "Nitish Kumar Reddy",
  "Abhishek Sharma": "Abhishek Sharma",
  "A Sharma": "Abhishek Sharma",
  "Avesh Khan": "Avesh Khan",
  "M Yadav": "Mayank Yadav",
  "H Rana": "Harshit Rana",
  "Y Dayal": "Yash Dayal",
  "V Chakravarthy": "Varun Chakravarthy",
  "S Yadav": "Suryakumar Yadav",
  "R Gaikwad": "Ruturaj Gaikwad",
  "S Iyer": "Shreyas Iyer",
  "R Pant": "Rishabh Pant",
  "A Patel": "Axar Patel",
  "K Yadav": "Kuldeep Yadav",
  "Y Chahal": "Yuzvendra Chahal",
  "M Siraj": "Mohammed Siraj",
  "A Singh": "Arshdeep Singh",
  "K Rabada": "Kagiso Rabada",
  "P Cummins": "Pat Cummins",
  "J Hazlewood": "Josh Hazlewood",
  "T Boult": "Trent Boult",
  "J Archer": "Jofra Archer",
  "M Starc": "Mitchell Starc",
}
const MAX_OVERS_PER_PLAYER = 4
const REQUIRED_OVERS = 20

function calculateBowlingOvers(players) {
  const bowlingPlayers = players.filter(
    (player) =>
      player &&
      (
        player.role === "Bowler" ||
        player.role === "All-rounder"
      )
  )

  const maximumOvers = bowlingPlayers.length * 4

  return {
    players: bowlingPlayers,
    overs: Math.min(maximumOvers, 20),
    valid: maximumOvers >= 20,
  }
}

function calculateTeamResult(players) {
  const validPlayers = players.filter(Boolean)

  if (validPlayers.length !== 11) {
    return null
  }

  /* ---------------------------------- */
  /* Convert raw power → percentile     */
  /* ---------------------------------- */

  // These values come from the full rated_players.json
  // distribution.

  const BATTING_P10 = 35.019
  const BATTING_P90 = 66.574

  const BOWLING_P10 = 43.116
  const BOWLING_P90 = 59.495

  function percentileScore(
    value,
    p10,
    p90
  ) {
    if (!value || value <= 0) {
      return 0
    }

    const score =
      ((value - p10) / (p90 - p10)) * 100

    return Math.max(
      0,
      Math.min(100, score)
    )
  }


  /* ---------------------------------- */
  /* Batting pool                       */
  /* ---------------------------------- */

  const battingPlayers = validPlayers
    .filter(
      (player) =>
        (
          player.role === "Batter" ||
          player.role === "All-rounder"
        ) &&
        player.power?.batting > 0
    )
    .map((player) => ({
      ...player,
      rating: percentileScore(
        player.power.batting,
        BATTING_P10,
        BATTING_P90
      ),
    }))


  // Only the strongest 7 batting options
  // form the team's batting core.

  const battingCore = [...battingPlayers]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 7)


  const battingPower =
    battingCore.length > 0
      ? battingCore.reduce(
          (total, player) =>
            total + player.rating,
          0
        ) / battingCore.length
      : 0


  /* ---------------------------------- */
  /* Bowling pool                       */
  /* ---------------------------------- */

  const bowlingPlayers = validPlayers
    .filter(
      (player) =>
        (
          player.role === "Bowler" ||
          player.role === "All-rounder"
        ) &&
        player.power?.bowling > 0
    )
    .map((player) => ({
      ...player,
      rating: percentileScore(
        player.power.bowling,
        BOWLING_P10,
        BOWLING_P90
      ),
    }))


  // Five bowlers = 20 overs.
  // Therefore only the best 5 bowling
  // contributors form the bowling core.

  const bowlingCore = [...bowlingPlayers]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5)


  const bowlingPower =
    bowlingCore.length > 0
      ? bowlingCore.reduce(
          (total, player) =>
            total + player.rating,
          0
        ) / bowlingCore.length
      : 0


  /* ---------------------------------- */
  /* Overall Team Power                 */
  /* ---------------------------------- */

  const teamPower =
    (battingPower * 0.55) +
    (bowlingPower * 0.45)


  /* ---------------------------------- */
  /* Team Rating                        */
  /* ---------------------------------- */

  let rating

  if (teamPower >= 92) {
    rating = "S+"
  } else if (teamPower >= 84) {
    rating = "S"
  } else if (teamPower >= 78) {
    rating = "A+"
  } else if (teamPower >= 72) {
    rating = "A"
  } else if (teamPower >= 65) {
    rating = "B+"
  } else if (teamPower >= 58) {
    rating = "B"
  } else if (teamPower >= 50) {
    rating = "C"
  } else {
    rating = "D"
  }


  return {
    battingPower: Number(
      battingPower.toFixed(2)
    ),

    bowlingPower: Number(
      bowlingPower.toFixed(2)
    ),

    teamPower: Number(
      teamPower.toFixed(2)
    ),

    rating,
  }
}
function getRoleImage(role) {
  if (role === "Batter") {
    return "/batsman.png"
  }

  if (role === "Bowler") {
    return "/bowler.png"
  }

  if (role === "All-rounder") {
    return "/allrounder.png"
  }

  return "/batsman.png"
}

function Build() {
  const [players, setPlayers] = useState([])
  const [activeSlot, setActiveSlot] = useState(null)
  const [isLocked, setIsLocked] = useState(false)
  const [teamResult, setTeamResult] = useState(null)
  const [draggedPlayer, setDraggedPlayer] = useState(null)
  const [selectedPlayers, setSelectedPlayers] = useState(
    Array(11).fill(null)
  )
  const [showNameModal, setShowNameModal] = useState(false)
const [teamName, setTeamName] = useState("")
const [submitting, setSubmitting] = useState(false)

  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("All")
  const [loading, setLoading] = useState(true)

  async function lockXI() {
  const currentPlayerCount =
    selectedPlayers.filter(Boolean).length

  const currentBowlingStatus =
    calculateBowlingOvers(selectedPlayers)

  if (currentPlayerCount !== 11) return
  if (!currentBowlingStatus.valid) return

  const result = calculateTeamResult(selectedPlayers)

  if (!result) return
  // Play confirmation sound
  lockSound.currentTime = 0
  lockSound.play().catch(() => {})


  setShowNameModal(true)
}

async function submitXI() {
  const trimmedName = teamName.trim()

  if (!trimmedName) return

  setSubmitting(true)

  const result = calculateTeamResult(selectedPlayers)

  if (!result) {
    setSubmitting(false)
    return
  }

  const { error } = await supabase
    .from("teams")
    .insert({
      team_name: trimmedName,
      player_ids: selectedPlayers.map(
        (player) => player.id
      ),
      team_power: result.teamPower,
      batting_power: result.battingPower,
      bowling_power: result.bowlingPower,
      rating: result.rating,
    })

  if (error) {
    console.error("Failed to submit XI:", error)
    alert("Couldn't submit your XI. Please try again.")
    setSubmitting(false)
    return
  }

  setTeamResult(result)
  setIsLocked(true)
  setShowNameModal(false)
  setSubmitting(false)

  console.log("XI submitted successfully!")
}

  useEffect(() => {
    fetch("/rated_players.json")
      .then((response) => response.json())
      .then((data) => {
        setPlayers(Object.values(data))
        setLoading(false)
      })
      .catch((error) => {
        console.error("Failed to load players:", error)
        setLoading(false)
      })
  }, [])

  const filteredPlayers = useMemo(() => {
    return players.filter((player) => {
      const friendlyName =
        playerAliases[player.name] || player.display_name || player.name

      const searchTerm = search.trim().toLowerCase()

      const matchesSearch =
        !searchTerm ||
        player.name.toLowerCase().includes(searchTerm) ||
        friendlyName.toLowerCase().includes(searchTerm)

      const matchesRole =
        roleFilter === "All" ||
        player.role === roleFilter

      return matchesSearch && matchesRole
    })
  }, [players, search, roleFilter])

  const selectedIds = selectedPlayers
    .filter(Boolean)
    .map((player) => player.id)

  function addPlayer(player, targetSlot = null) {
  if (selectedIds.includes(player.id)) {
    return
  }

  const slot =
    targetSlot !== null
      ? targetSlot
      : selectedPlayers.findIndex(
          (player) => player === null
        )

  if (slot === -1 || slot === null) {
    return
  }

  const updated = [...selectedPlayers]
  updated[slot] = player

  setSelectedPlayers(updated)
}
  function removePlayer(index) {
    const updated = [...selectedPlayers]
    updated[index] = null
    setSelectedPlayers(updated)
  }

  function handleDragStart(player) {
  setDraggedPlayer(player)
}

function handleDragOver(event) {
  event.preventDefault()
}

function handleDrop(event, targetSlot) {
  event.preventDefault()

  if (!draggedPlayer) return

  const updated = [...selectedPlayers]

  const currentIndex = selectedPlayers.findIndex(
    (player) => player?.id === draggedPlayer.id
  )

  // Player is already in the XI → SWAP
  if (currentIndex !== -1) {
    const targetPlayer = updated[targetSlot]

    updated[targetSlot] = draggedPlayer
    updated[currentIndex] = targetPlayer
  }

  // Player is coming from the player pool
  else {
    if (updated[targetSlot]) {
      setDraggedPlayer(null)
      return
    }

    updated[targetSlot] = draggedPlayer
  }

  setSelectedPlayers(updated)
  setDraggedPlayer(null)
}

  const playerCount = selectedPlayers.filter(Boolean).length
  const bowlingStatus = calculateBowlingOvers(selectedPlayers)

  function downloadXI() {
  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")

  const width = 1400
  const height = 1860

  canvas.width = width
  canvas.height = height

  // =========================================
  // THE CREASE COLOUR PALETTE
  // =========================================

  const CREAM = "#F7F3EA"
  const INK = "#101D35"
  const GOLD = "#B18A45"
  const MUTED = "#7A7468"
  const BORDER = "#D9D2C4"
  const CARD = "#FBF9F4"

  // =========================================
  // BACKGROUND
  // =========================================

  ctx.fillStyle = CREAM
  ctx.fillRect(0, 0, width, height)

  // =========================================
  // TOP ACCENT LINE
  // =========================================

  ctx.fillStyle = GOLD
  ctx.fillRect(80, 70, 1240, 2)

  // =========================================
  // HEADER
  // =========================================

  ctx.fillStyle = INK
  ctx.font = "600 26px Georgia"
  ctx.fillText("THE CREASE", 80, 125)

  ctx.fillStyle = MUTED
  ctx.font = "500 16px Arial"
  ctx.letterSpacing = "3px"
  ctx.fillText("YOUR LOCKED XI", 80, 160)

  ctx.letterSpacing = "0px"

  // Main title
  ctx.fillStyle = INK
  ctx.font = "italic 64px Georgia"
  ctx.fillText("MY XI", 80, 235)

  // Small divider
  ctx.fillStyle = GOLD
  ctx.fillRect(80, 265, 90, 2)

  // =========================================
  // RESULT CARD
  // =========================================

  ctx.fillStyle = CARD
  ctx.beginPath()
  ctx.roundRect(80, 315, 1240, 250, 18)
  ctx.fill()

  ctx.strokeStyle = BORDER
  ctx.lineWidth = 1
  ctx.stroke()

  // =========================================
  // TEAM POWER
  // =========================================

  ctx.fillStyle = MUTED
  ctx.font = "600 17px Arial"
  ctx.fillText("TEAM POWER", 125, 375)

  ctx.fillStyle = INK
  ctx.font = "500 92px Georgia"
  ctx.fillText(
    String(teamResult.teamPower),
    120,
    485
  )

  // =========================================
  // TEAM RATING
  // =========================================

  ctx.fillStyle = MUTED
  ctx.font = "600 17px Arial"
  ctx.fillText("TEAM RATING", 1080, 375)

  ctx.fillStyle = GOLD
  ctx.font = "500 92px Georgia"
  ctx.fillText(
    teamResult.rating,
    1080,
    485
  )

  // =========================================
  // PLAYERS
  // =========================================

  let y = 650

  selectedPlayers.forEach((player, index) => {
    if (!player) return

    // Card
    ctx.fillStyle = CARD
    ctx.beginPath()
    ctx.roundRect(
      80,
      y - 45,
      1240,
      82,
      12
    )
    ctx.fill()

    ctx.strokeStyle = BORDER
    ctx.lineWidth = 1
    ctx.stroke()

    // Number
    ctx.fillStyle = GOLD
    ctx.font = "600 17px Arial"

    ctx.fillText(
      String(index + 1).padStart(2, "0"),
      115,
      y + 5
    )

    // Player name
    const name =
      playerAliases[player.name] ||
      player.display_name ||
      player.name

    ctx.fillStyle = INK
    ctx.font = "500 25px Georgia"

    ctx.fillText(
      name,
      180,
      y + 5
    )

    // Role
    ctx.fillStyle = MUTED
    ctx.font = "600 15px Arial"

    ctx.fillText(
      player.role.toUpperCase(),
      1050,
      y + 5
    )

    y += 95
  })

  // =========================================
  // BOTTOM STATS
  // =========================================

  const statsY = 1700

  ctx.strokeStyle = BORDER
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(80, 1605)
  ctx.lineTo(1320, 1605)
  ctx.stroke()

  // Batting
  ctx.fillStyle = MUTED
  ctx.font = "600 16px Arial"
  ctx.fillText(
    "BATTING POWER",
    80,
    statsY
  )

  ctx.fillStyle = INK
  ctx.font = "500 38px Georgia"
  ctx.fillText(
    String(teamResult.battingPower),
    80,
    statsY + 45
  )

  // Bowling
  ctx.fillStyle = MUTED
  ctx.font = "600 16px Arial"
  ctx.fillText(
    "BOWLING POWER",
    500,
    statsY
  )

  ctx.fillStyle = INK
  ctx.font = "500 38px Georgia"
  ctx.fillText(
    String(teamResult.bowlingPower),
    500,
    statsY + 45
  )

  // =========================================
  // FOOTER
  // =========================================

  ctx.fillStyle = GOLD
  ctx.fillRect(80, 1780, 1240, 2)

  ctx.fillStyle = MUTED
  ctx.font = "italic 15px Georgia"

  ctx.fillText(
    "FOR THE LOVE OF THE GAME",
    80,
    1825
  )

  // =========================================
  // DOWNLOAD
  // =========================================

  const link = document.createElement("a")

  link.download = "the-crease-my-xi.png"
  link.href = canvas.toDataURL("image/png")

  link.click()
}

  return (
    <div className="build-page">
      <div className="build-backdrop" aria-hidden="true">
  <span>for the love of</span>
  <strong>THE GAME</strong>
</div>

      <header className="build-header">
        <div>
          <h1>BUILD YOUR XI</h1>
        </div>

        <div className="build-header-stats">
          <div className="team-status">
            <span>PLAYERS</span>
            <strong>{playerCount} / 11</strong>
          </div>

          <div className="overs-status">
            <span>
              {bowlingStatus.valid
                ? "20 OVERS COVERED"
                : "BOWLING CAPACITY"}
            </span>

            <strong
              className={
                bowlingStatus.valid
                  ? "overs-valid"
                  : "overs-incomplete"
              }
            >
              {bowlingStatus.overs} / 20
            </strong>
          </div>
        </div>
      </header>

      <main className="builder">

        {/* ============================= */}
        {/* YOUR XI                       */}
        {/* ============================= */}

        <section className="xi-section">

          <div className="section-heading">
            <div>
              <p className="section-eyebrow">YOUR SQUAD</p>
              <h2>YOUR XI</h2>
            </div>
          </div>

          <div className="xi-grid">

            {selectedPlayers.map((player, index) => (
             <div
  className={`xi-slot ${
    player ? "xi-slot-filled" : ""
  } ${draggedPlayer ? "xi-slot-drag-target" : ""}`}
  key={index}
  onDragOver={handleDragOver}
  onDrop={(event) => handleDrop(event, index)}
>

                {player ? (
  <div
    className="selected-player"
    draggable
    onDragStart={() => handleDragStart(player)}
    onDragEnd={() => setDraggedPlayer(null)}
  >

    <div className="selected-player-art" aria-hidden="true">
      <img
        src={getRoleImage(player.role)}
        alt=""
      />
    </div>

    <div
      className="selected-player-overlay"
      aria-hidden="true"
    />

    <button
      className="remove-player"
      onClick={(event) => {
        event.stopPropagation()
        removePlayer(index)
      }}
      aria-label={`Remove ${player.name}`}
      draggable={false}
    >
      ×
    </button>

    <span className="slot-number">
      {String(index + 1).padStart(2, "0")}
    </span>

    <div className="selected-player-info">
      <strong>
        {playerAliases[player.name] ||
          player.display_name ||
          player.name}
      </strong>

      <span>{player.role}</span>
    </div>

  </div> ) : (
                  <button
                    className="add-player"
                    type="button"
                    onClick={() => {
  setActiveSlot(index)

  setTimeout(() => {
    document
      .querySelector(".player-search input")
      ?.focus()
  }, 50)
}}
                  >
                    <span>+</span>
                    <small>
                      SLOT {String(index + 1).padStart(2, "0")}
                    </small>
                  </button>
                )}

              </div>
            ))}

          </div>

          {!isLocked && (
  <div className="lock-section">

    <button
      className="lock-xi-button"
      disabled={
        playerCount !== 11 ||
        !bowlingStatus.valid
      }
      onClick={lockXI}
    >
      LOCK MY XI
      <span>→</span>
    </button>

    {playerCount < 11 && (
      <p>
        Select {11 - playerCount} more player
        {11 - playerCount !== 1 ? "s" : ""}
      </p>
    )}

    {playerCount === 11 && !bowlingStatus.valid && (
      <p>
        Your XI needs more bowling capacity.
      </p>
    )}

  </div>
)}

        </section>


        {/* ============================= */}
        {/* PLAYER POOL                   */}
        {/* ============================= */}

        <aside className="player-panel">

          <div className="player-panel-header">

            <div>
              <p className="section-eyebrow">PLAYER POOL</p>
              <h2>PLAYERS</h2>
            </div>

            <span className="player-count">
              {players.length} PLAYERS
            </span>

          </div>


          {/* Search */}

          <div className="player-search">

            <span>⌕</span>

            <input
              type="text"
              placeholder="Search players..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              aria-label="Search players"
            />

          </div>


          {/* Role filters */}

          <div className="role-filters">

            {[
              "All",
              "Batter",
              "Bowler",
              "All-rounder"
            ].map((role) => (
              <button
                key={role}
                className={
                  roleFilter === role
                    ? "role-filter active"
                    : "role-filter"
                }
                onClick={() => setRoleFilter(role)}
              >
                {role}
              </button>
            ))}

          </div>


          {/* Player list */}

          <div className="player-list">

            {loading ? (
              <div className="player-message">
                Loading players...
              </div>
            ) : filteredPlayers.length === 0 ? (
              <div className="player-message">
                No players found.
              </div>
            ) : (

              filteredPlayers.map((player) => {

                const alreadySelected =
                  selectedIds.includes(player.id)

                return (
                  <button
  className={`player-card ${
    alreadySelected
      ? "player-card-selected"
      : ""
  }`}
  key={player.id}
  draggable={!alreadySelected}
  onDragStart={() => handleDragStart(player)}
  onDragEnd={() => setDraggedPlayer(null)}
  onClick={() => {
    addPlayer(player, activeSlot)
    setActiveSlot(null)
  }}
  disabled={alreadySelected}
>

                    <div className="player-card-main">

                      <strong>
                        {playerAliases[player.name] ||player.display_name || player.name}
                      </strong>

                      <span>
                        {player.role}
                      </span>

                    </div>

                    <div className="player-card-stats">

                      <div>
                        <small>RUNS</small>
                        <strong>
                          {player.batting.runs}
                        </strong>
                      </div>

                      <div>
                        <small>SR</small>
                        <strong>
                          {player.batting.strike_rate}
                        </strong>
                      </div>

                      <div>
                        <small>WKT</small>
                        <strong>
                          {player.bowling.wickets}
                        </strong>
                      </div>

                      <div>
                        <small>ECON</small>
                        <strong>
                          {player.bowling.economy}
                        </strong>
                      </div>

                    </div>

                    <span className="player-add-indicator">
                      {alreadySelected ? "✓" : "+"}
                    </span>

                  </button>
                )
              })

            )}

          </div>

        </aside>

      </main>

      {isLocked && teamResult && (
  <section className="result-section">

    <div className="result-eyebrow">
      YOUR XI IS LOCKED
    </div>

    <h2>LET'S SEE WHAT YOU BUILT.</h2>

    <div className="result-main">

      <div className="team-power">
        <span>TEAM POWER</span>

        <strong>
          {teamResult.teamPower}
        </strong>
      </div>

      <div className="team-rating">
        <span>TEAM RATING</span>

        <strong>
          {teamResult.rating}
        </strong>
      </div>

    </div>

    <div className="result-breakdown">

      <div>
        <span>BATTING POWER</span>

        <strong>
          {teamResult.battingPower}
        </strong>
      </div>

      <div>
        <span>BOWLING POWER</span>

        <strong>
          {teamResult.bowlingPower}
        </strong>
      </div>

    </div>

    <div className="result-actions">

  <button
    className="result-button primary"
    onClick={downloadXI}
  >
    <span>DOWNLOAD XI</span>
    <span className="button-arrow">↓</span>
  </button>

  <button
    className="result-button secondary"
    onClick={() => {
      setIsLocked(false)
      setTeamResult(null)
      setSelectedPlayers(Array(11).fill(null))
      setTeamName("")
    }}
  >
    BUILD ANOTHER XI
    <span className="button-arrow">→</span>
  </button>

</div>
  </section>
)}
{showNameModal && (
  <div className="team-name-overlay">
    <div className="team-name-modal">

      <p className="team-name-eyebrow">
        THE CREASE · YOUR XI
      </p>

      <h2>
        NAME YOUR XI
      </h2>

      <p className="team-name-description">
        Give your team a name before you
        send it to the leaderboard.
      </p>

      <input
        type="text"
        value={teamName}
        onChange={(event) =>
          setTeamName(event.target.value)
        }
        placeholder="e.g. Mumbai Mavericks"
        maxLength={40}
        autoFocus
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            submitXI()
          }
        }}
      />

      <div className="team-name-actions">

        <button
          type="button"
          className="team-name-cancel"
          onClick={() => {
            setShowNameModal(false)
            setTeamName("")
          }}
        >
          CANCEL
        </button>

        <button
          type="button"
          className="team-name-submit"
          disabled={!teamName.trim() || submitting}
          onClick={submitXI}
        >
          {submitting ? "SUBMITTING..." : "LOCK XI →"}
        </button>

      </div>

    </div>
  </div>
)}
    </div>
  )
}


export default Build