import json
import os

DATA_FOLDER = "data/ipl"
OUTPUT_FILE = "players.json"

players = {}


def get_player(player_id, name):
    if player_id not in players:
        players[player_id] = {
            "id": player_id,
            "name": name,

            "matches": set(),
            "teams": set(),

            "batting": {
                "runs": 0,
                "balls": 0,
                "fours": 0,
                "sixes": 0,
                "dismissals": 0
            },

            "bowling": {
                "balls": 0,
                "runs": 0,
                "wickets": 0,
                "dots": 0
            }
        }

    return players[player_id]


def process_match(filepath):
    with open(filepath, "r", encoding="utf-8") as file:
        match = json.load(file)

    match_id = os.path.splitext(os.path.basename(filepath))[0]

    info = match["info"]

    # ------------------------------------------------
    # PLAYER REGISTRY
    # ------------------------------------------------

    registry = info.get("registry", {}).get("people", {})

    # ------------------------------------------------
    # REGISTER EVERY PLAYER WHO PLAYED THE MATCH
    # ------------------------------------------------

    for team, team_players in info["players"].items():

        for name in team_players:

            player_id = registry.get(name)

            # Normally every player should have a registry ID.
            # If one doesn't, use the name as a fallback.
            if player_id is None:
                player_id = "name:" + name

            player = get_player(player_id, name)

            player["matches"].add(match_id)
            player["teams"].add(team)

    # ------------------------------------------------
    # PROCESS EVERY DELIVERY
    # ------------------------------------------------

    for innings in match["innings"]:

        for over in innings["overs"]:

            for delivery in over["deliveries"]:

                batter_name = delivery["batter"]
                bowler_name = delivery["bowler"]

                batter_id = registry.get(
                    batter_name,
                    "name:" + batter_name
                )

                bowler_id = registry.get(
                    bowler_name,
                    "name:" + bowler_name
                )

                batter = get_player(batter_id, batter_name)
                bowler = get_player(bowler_id, bowler_name)

                # ------------------------------------------------
                # BATTING
                # ------------------------------------------------

                runs = delivery["runs"]
                extras = delivery.get("extras", {})

                batter_runs = runs["batter"]

                batter["batting"]["runs"] += batter_runs

                # Wides do not count as a ball faced
                if "wides" not in extras:
                    batter["batting"]["balls"] += 1

                if batter_runs == 4:
                    batter["batting"]["fours"] += 1

                if batter_runs == 6:
                    batter["batting"]["sixes"] += 1

                # ------------------------------------------------
                # BOWLING
                # ------------------------------------------------

                # Wides do not count as legal balls
                if "wides" not in extras:
                    bowler["bowling"]["balls"] += 1

                bowler_runs = runs["total"]

                # These runs are not charged to the bowler
                bowler_runs -= extras.get("legbyes", 0)
                bowler_runs -= extras.get("byes", 0)

                bowler["bowling"]["runs"] += bowler_runs

                # Dot ball
                if runs["total"] == 0:
                    bowler["bowling"]["dots"] += 1

                # ------------------------------------------------
                # WICKETS
                # ------------------------------------------------

                for wicket in delivery.get("wickets", []):

                    wicket_kind = wicket["kind"]

                    # These wickets are not credited to the bowler
                    non_bowler_wickets = [
                        "run out",
                        "retired hurt",
                        "retired out",
                        "obstructing the field"
                    ]

                    if wicket_kind not in non_bowler_wickets:
                        bowler["bowling"]["wickets"] += 1

                    player_out_name = wicket["player_out"]

                    player_out_id = registry.get(
                        player_out_name,
                        "name:" + player_out_name
                    )

                    player_out = get_player(
                        player_out_id,
                        player_out_name
                    )

                    player_out["batting"]["dismissals"] += 1


def clean_data():

    output = {}

    for player_id, player in players.items():

        batting = player["batting"]
        bowling = player["bowling"]

        # -----------------------------
        # BATTING AVERAGE
        # -----------------------------

        average = 0

        if batting["dismissals"] > 0:
            average = batting["runs"] / batting["dismissals"]

        # -----------------------------
        # STRIKE RATE
        # -----------------------------

        strike_rate = 0

        if batting["balls"] > 0:
            strike_rate = (
                batting["runs"] /
                batting["balls"]
            ) * 100

        # -----------------------------
        # BOWLING ECONOMY
        # -----------------------------

        economy = 0

        if bowling["balls"] > 0:
            economy = (
                bowling["runs"] /
                bowling["balls"]
            ) * 6

        
        

        # -----------------------------
        # FINAL PLAYER OBJECT
        # -----------------------------

        output[player_id] = {
            "id": player_id,
            "name": player["name"],


            "matches": len(player["matches"]),

            "teams": sorted(list(player["teams"])),

            "batting": {
                "runs": batting["runs"],
                "balls": batting["balls"],
                "fours": batting["fours"],
                "sixes": batting["sixes"],
                "dismissals": batting["dismissals"],
                "average": round(average, 2),
                "strike_rate": round(strike_rate, 2)
            },

            "bowling": {
                "balls": bowling["balls"],
                "runs": bowling["runs"],
                "wickets": bowling["wickets"],
                "dots": bowling["dots"],
                "economy": round(economy, 2)
            }
        }

    return output


# =====================================================
# MAIN PROGRAM
# =====================================================

files = [
    file
    for file in os.listdir(DATA_FOLDER)
    if file.endswith(".json")
]

print(f"Found {len(files)} matches.")

for i, filename in enumerate(files, start=1):

    filepath = os.path.join(DATA_FOLDER, filename)

    process_match(filepath)

    if i % 100 == 0:
        print(f"Processed {i}/{len(files)} matches")


result = clean_data()

with open(OUTPUT_FILE, "w", encoding="utf-8") as file:
    json.dump(result, file, indent=2)

print()
print("Done.")
print(f"Players found: {len(result)}")
print(f"Saved to: {OUTPUT_FILE}")