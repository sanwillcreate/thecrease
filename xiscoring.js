// =========================================
// XI VALIDATION + POWER CALCULATION
// =========================================

export function calculateXI(xi) {
    // xi = array containing selected 11 player objects

    // -----------------------------------------
    // BASIC VALIDATION
    // -----------------------------------------

    if (xi.length !== 11) {
        return {
            valid: false,
            reason: `Need 11 players. Currently selected: ${xi.length}`,
            battingPower: 0,
            bowlingPower: 0,
            overallPower: 0,
            bowlingCapacity: 0
        };
    }

    // -----------------------------------------
    // COUNT BOWLING RESOURCES
    // -----------------------------------------

    const bowlingOptions = xi.filter(
        player =>
            player.role === "Bowler" ||
            player.role === "All-rounder"
    ).length;

    // Each Bowler / All-rounder can bowl max 4 overs

    const bowlingCapacity = bowlingOptions * 4;

    // -----------------------------------------
    // CHECK 20-OVER REQUIREMENT
    // -----------------------------------------

    if (bowlingCapacity < 20) {
        return {
            valid: false,

            reason:
                `Not enough bowling resources. ` +
                `${bowlingCapacity}/20 overs available.`,

            battingPower: 0,
            bowlingPower: 0,
            overallPower: 0,

            bowlingCapacity: bowlingCapacity
        };
    }

    // -----------------------------------------
    // BATTING POWER
    // -----------------------------------------
    //
    // EVERY PLAYER COUNTS
    //

    const totalBattingPower = xi.reduce(
        (total, player) =>
            total + (player.power?.batting || 0),
        0
    );

    const battingPower =
        totalBattingPower / 11;

    // -----------------------------------------
    // BOWLING POWER
    // -----------------------------------------
    //
    // EVERY PLAYER COUNTS
    //
    // Part-time bowling is NOT ignored.
    //

    const totalBowlingPower = xi.reduce(
        (total, player) =>
            total + (player.power?.bowling || 0),
        0
    );

    const bowlingPower =
        totalBowlingPower / 11;

    // -----------------------------------------
    // OVERALL XI POWER
    // -----------------------------------------

    const overallPower =
        (battingPower * 0.50) +
        (bowlingPower * 0.50);

    // -----------------------------------------
    // RETURN RESULT
    // -----------------------------------------

    return {
        valid: true,

        reason: "XI is valid",

        battingPower:
            Number(battingPower.toFixed(2)),

        bowlingPower:
            Number(bowlingPower.toFixed(2)),

        overallPower:
            Number(overallPower.toFixed(2)),

        bowlingOptions:
            bowlingOptions,

        bowlingCapacity:
            bowlingCapacity
    };
}