import json
import math

INPUT_FILE = "players.json"
OUTPUT_FILE = "rated_players.json"

MIN_BATTING_BALLS = 300
MIN_BOWLING_BALLS = 300

# A smaller reference than the old 2500-ball value lets established
# players become trustworthy faster while still shrinking small samples.
CONFIDENCE_REFERENCE = 1200

# =========================================
# ROLE THRESHOLDS
# =========================================

ROLE_BATTING_BALLS = 300
ROLE_BATTING_RUNS = 150

ROLE_BOWLING_BALLS = 300
ROLE_BOWLING_WICKETS = 5


# =========================================
# LOAD DATA
# =========================================

with open(
    INPUT_FILE,
    "r",
    encoding="utf-8"
) as file:

    players = json.load(file)


# =========================================
# PERCENTILE FUNCTION
# =========================================

def percentile_score(value, values):

    if not values:
        return 50

    count = 0

    for other in values:

        if other <= value:
            count += 1

    return (
        count / len(values)
    ) * 100


# =========================================
# CONFIDENCE FUNCTION
# =========================================

def calculate_confidence(balls):

    confidence = 1 - math.exp(
        -balls / CONFIDENCE_REFERENCE
    )

    return confidence


# =========================================
# CREATE COMPARISON POOLS
# =========================================

batting_pool = []
bowling_pool = []

for player in players.values():

    batting = player["batting"]
    bowling = player["bowling"]

    # -------------------------------------
    # BATTING POOL
    # -------------------------------------

    if batting["balls"] >= MIN_BATTING_BALLS:

        strike_rate = (
            batting["runs"] /
            batting["balls"]
        ) * 100

        average = (
            batting["runs"] /
            batting["dismissals"]
            if batting["dismissals"] > 0
            else batting["runs"]
        )

        boundary_rate = (
            batting["fours"] +
            (1.5 * batting["sixes"])
        ) / batting["balls"]

        batting_pool.append({

            "id": player["id"],

            "strike_rate":
                strike_rate,

            "average":
                average,

            "boundary_rate":
                boundary_rate,

            "balls":
                batting["balls"]
        })

    # -------------------------------------
    # BOWLING POOL
    # -------------------------------------

    if bowling["balls"] >= MIN_BOWLING_BALLS:

        wicket_rate = (
            bowling["wickets"] /
            bowling["balls"]
        )

        economy = (
            bowling["runs"] /
            bowling["balls"]
        ) * 6

        dot_rate = (
            bowling["dots"] /
            bowling["balls"]
        )

        bowling_pool.append({

            "id": player["id"],

            "wicket_rate":
                wicket_rate,

            "economy":
                economy,

            "dot_rate":
                dot_rate,

            "balls":
                bowling["balls"]
        })


print(
    f"Batting comparison pool: "
    f"{len(batting_pool)} players"
)

print(
    f"Bowling comparison pool: "
    f"{len(bowling_pool)} players"
)


# =========================================
# STATISTIC LISTS
# =========================================

strike_rates = [
    player["strike_rate"]
    for player in batting_pool
]

batting_averages = [
    player["average"]
    for player in batting_pool
]

boundary_rates = [
    player["boundary_rate"]
    for player in batting_pool
]

wicket_rates = [
    player["wicket_rate"]
    for player in bowling_pool
]

economies = [
    player["economy"]
    for player in bowling_pool
]

dot_rates = [
    player["dot_rate"]
    for player in bowling_pool
]


# =========================================
# RATING STORAGE
# =========================================

ratings = {}


# =========================================
# BATTING POWER
# =========================================

for player in batting_pool:

    # -------------------------------------
    # STRIKE RATE SCORE
    # -------------------------------------

    sr_score = percentile_score(
        player["strike_rate"],
        strike_rates
    )

    # -------------------------------------
    # AVERAGE SCORE
    # -------------------------------------

    average_score = percentile_score(
        player["average"],
        batting_averages
    )

    # -------------------------------------
    # BOUNDARY SCORE
    # -------------------------------------

    boundary_score = percentile_score(
        player["boundary_rate"],
        boundary_rates
    )

    # -------------------------------------
    # RAW BATTING POWER
    # -------------------------------------
    #
    # Strike rate remains the largest single
    # component because this is T20 cricket.
    #
    # Average protects against rewarding pure
    # acceleration without enough run value.
    #
    # Boundary rate adds a smaller signal for
    # attacking intent without dominating SR.
    #

    raw_power = (
        0.50 * sr_score +
        0.30 * average_score +
        0.20 * boundary_score
    )

    # -------------------------------------
    # CONFIDENCE
    # -------------------------------------

    confidence = calculate_confidence(
        player["balls"]
    )

    # Confidence shrinks extreme results
    # toward a neutral 50 rather than acting
    # as a simple penalty.

    final_power = (
        50 +
        confidence *
        (raw_power - 50)
    )

    ratings[player["id"]] = {

        "batting_power": round(
            final_power,
            2
        ),

        "batting_details": {

            "strike_rate_score": round(
                sr_score,
                2
            ),

            "average_score": round(
                average_score,
                2
            ),

            "boundary_score": round(
                boundary_score,
                2
            ),

            "confidence": round(
                confidence * 100,
                2
            )
        }
    }


# =========================================
# BOWLING POWER
# =========================================

for player in bowling_pool:

    # -------------------------------------
    # WICKET SCORE
    # -------------------------------------

    wicket_score = percentile_score(
        player["wicket_rate"],
        wicket_rates
    )

    # -------------------------------------
    # ECONOMY SCORE
    # -------------------------------------

    economy_percentile = percentile_score(
        player["economy"],
        economies
    )

    # Lower economy is better.

    economy_score = (
        100 -
        economy_percentile
    )

    # -------------------------------------
    # DOT BALL SCORE
    # -------------------------------------

    dot_score = percentile_score(
        player["dot_rate"],
        dot_rates
    )

    # -------------------------------------
    # RAW BOWLING POWER
    # -------------------------------------
    #
    # Wicket taking gets the largest weight.
    # Economy remains equally important in
    # practical T20 value.
    # Dot balls are useful but less decisive.
    #

    raw_power = (
        0.45 * wicket_score +
        0.40 * economy_score +
        0.15 * dot_score
    )

    # -------------------------------------
    # CONFIDENCE
    # -------------------------------------

    confidence = calculate_confidence(
        player["balls"]
    )

    # Confidence shrinks extreme results
    # toward a neutral 50.

    final_power = (
        50 +
        confidence *
        (raw_power - 50)
    )

    ratings[player["id"]] = ratings.get(
        player["id"],
        {}
    )

    ratings[player["id"]][
        "bowling_power"
    ] = round(
        final_power,
        2
    )

    ratings[player["id"]][
        "bowling_details"
    ] = {

        "wicket_score": round(
            wicket_score,
            2
        ),

        "economy_score": round(
            economy_score,
            2
        ),

        "dot_score": round(
            dot_score,
            2
        ),

        "confidence": round(
            confidence * 100,
            2
        )
    }


# =========================================
# CLASSIFY ROLE
# =========================================

def determine_role(player):

    batting = player["batting"]
    bowling = player["bowling"]

    batting_qualified = (
        batting["balls"] >= ROLE_BATTING_BALLS
        and
        batting["runs"] >= ROLE_BATTING_RUNS
    )

    bowling_qualified = (
        bowling["balls"] >= ROLE_BOWLING_BALLS
        and
        bowling["wickets"] >= ROLE_BOWLING_WICKETS
    )

    # -------------------------------------
    # ALL-ROUNDER FIRST
    # -------------------------------------

    if batting_qualified and bowling_qualified:

        return "All-rounder"

    # -------------------------------------
    # BATTER
    # -------------------------------------

    if batting_qualified:

        return "Batter"

    # -------------------------------------
    # BOWLER
    # -------------------------------------

    if bowling_qualified:

        return "Bowler"

    # -------------------------------------
    # DOES NOT QUALIFY
    # -------------------------------------

    return None


# =========================================
# ADD POWER + ROLE
# =========================================

rated_players = {}

removed_players = 0

role_counts = {
    "Batter": 0,
    "Bowler": 0,
    "All-rounder": 0
}


for player_id, player in players.items():

    role = determine_role(player)

    # -------------------------------------
    # REMOVE PLAYERS WITH NO ROLE
    # -------------------------------------

    if role is None:

        removed_players += 1

        continue

    # -------------------------------------
    # CREATE PLAYER OUTPUT
    # -------------------------------------

    player["role"] = role

    player["power"] = {

        "batting": ratings.get(
            player_id,
            {}
        ).get(
            "batting_power",
            0
        ),

        "bowling": ratings.get(
            player_id,
            {}
        ).get(
            "bowling_power",
            0
        )
    }

    player["power_details"] = {

        "batting": ratings.get(
            player_id,
            {}
        ).get(
            "batting_details",
            {}
        ),

        "bowling": ratings.get(
            player_id,
            {}
        ).get(
            "bowling_details",
            {}
        )
    }

    rated_players[player_id] = player

    role_counts[role] += 1


# =========================================
# SAVE RESULT
# =========================================

with open(
    OUTPUT_FILE,
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        rated_players,
        file,
        indent=2
    )


# =========================================
# PRINT ROLE SUMMARY
# =========================================

print()
print("Role Classification")
print("--------------------")

print(
    f"Batters: "
    f"{role_counts['Batter']}"
)

print(
    f"Bowlers: "
    f"{role_counts['Bowler']}"
)

print(
    f"All-rounders: "
    f"{role_counts['All-rounder']}"
)

print(
    f"Removed: "
    f"{removed_players}"
)


# =========================================
# SORT PLAYERS
# =========================================

top_batters = sorted(
    rated_players.values(),
    key=lambda player:
        player["power"]["batting"],
    reverse=True
)

top_bowlers = sorted(
    rated_players.values(),
    key=lambda player:
        player["power"]["bowling"],
    reverse=True
)


# =========================================
# TOP 10 BATTING POWER
# =========================================

print()
print("Top 10 Batting Power")
print("--------------------")

for i, player in enumerate(
    top_batters[:10],
    start=1
):

    print(
        f"{i}. "
        f"{player['name']} - "
        f"{player['power']['batting']}"
    )


# =========================================
# TOP 10 BOWLING POWER
# =========================================

print()
print("Top 10 Bowling Power")
print("--------------------")

for i, player in enumerate(
    top_bowlers[:10],
    start=1
):

    print(
        f"{i}. "
        f"{player['name']} - "
        f"{player['power']['bowling']}"
    )


# =========================================
# FINISH
# =========================================

print()
print("Done.")
print(
    f"Saved to: {OUTPUT_FILE}"
)
