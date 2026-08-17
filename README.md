# The Crease

**Build your legendary XI. Challenge the world.**

The Crease is a cricket team-building web app where you can create your perfect IPL XI, balance your squad, and see how your team ranks against other players.

## Live

[Play The Crease](YOUR_VERCEL_URL)

Replace the URL above with the actual Vercel URL once deployed.

## Features

- Build your own IPL XI
- Select from a large pool of players
- Search and filter players by role
- Balance your squad across batting and bowling
- Bowling capacity validation
- Team Power and Team Rating
- Community leaderboard
- Give your XI a custom name
- Responsive design for desktop, tablet and mobile
- Interactive sound effects for key actions
- Vercel Analytics

## How It Works

1. Open Build Your XI
2. Select 11 players
3. Make sure your squad has enough bowling capacity
4. Review your team's power and rating
5. Lock your XI
6. Give your team a name
7. Submit it to the leaderboard
8. See how your team compares with other players

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Supabase
- Vercel
- Vercel Analytics

## Player Data

Player and match statistics used by The Crease are derived from Cricsheet data.

The data is processed and used to power player statistics, team calculations and squad evaluation within the application.

Data source:

https://cricsheet.org/

## Backend

The Crease uses Supabase to store submitted teams and power the community leaderboard.

Teams submitted by users can include:

- Team name
- Selected players
- Team Power
- Batting Power
- Bowling Power
- Team Rating

Row Level Security (RLS) is enabled on the database to control access to stored data.

## Running Locally

Clone the repository:

```bash
git clone https://github.com/sanwillcreate/thecrease.git