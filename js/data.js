// ============================================================
// LBA 3v3 BASKETBALL LEAGUE — MASTER DATA FILE
// All teams, rosters, schedules, scores, and standings data
// ============================================================

const LEAGUE_DATA = {
    leagueName: "LBA 3v3 Basketball League",
    season: "Season 1",
    commissioner: "Commissioner Goat",

    conferences: {
        inferno: {
            name: "Inferno Conference",
            emoji: "🔥",
            color: "#ff4500",
            teams: ["shadow-vipers", "thunder-yetis", "neon-phantoms", "blaze-raptors"]
        },
        frost: {
            name: "Frost Conference",
            emoji: "❄️",
            color: "#00bfff",
            teams: ["volt-krakens", "iron-wolves", "cosmic-dragons", "storm-titans"]
        }
    },

    teams: {
        "shadow-vipers": {
            name: "Shadow Vipers",
            shortName: "Vipers",
            emoji: "🐍",
            conference: "inferno",
            primaryColor: "#1a1a2e",
            secondaryColor: "#6b21a8",
            accentColor: "#c084fc",
            wins: 5,
            losses: 2,
            pointsFor: 147,
            pointsAgainst: 121,
            streak: "W3",
            origin: "Born in the darkness of a late-night pickup game, the Shadow Vipers strike without warning. Their founder said he saw a king cobra on the court one night and knew — this team would have venom in every move. Silent. Deadly. Unstoppable.",
            culture: "The Vipers don't talk trash — they let the scoreboard do the screaming. Their pregame ritual? Complete silence for 60 seconds, then an eruption of energy. They move as one unit, like a snake coiling before it strikes. Respect the process. Trust the venom.",
            motto: "Strike Silent. Score Loud.",
            roster: [
                { name: "Marcus 'Mamba' Johnson", number: 1, position: "PG/SG", height: "5'6\"", grade: "8th", bio: "The floor general with the crossover that breaks ankles and hearts. Marcus has been hooping since age 4 and has the handles to prove it. Known for his no-look passes that leave defenders dizzy.", funFact: "Can solve a Rubik's cube in under 2 minutes while dribbling." },
                { name: "DeShawn 'Poison' Mitchell", number: 7, position: "SF/PF", height: "5'8\"", grade: "8th", bio: "The defensive anchor who blocks shots and steals souls. DeShawn's wingspan is legendary for his age, and he uses every inch of it to terrorize opponents.", funFact: "Has a pet snake named Kobe." },
                { name: "Tyler 'Ghost' Reeves", number: 13, position: "SG/SF", height: "5'5\"", grade: "7th", bio: "You don't see Tyler coming until it's too late. The youngest Viper has the purest jumper on the team and hits threes like they're layups.", funFact: "Once scored 15 points in a half without anyone on the other team remembering guarding him." },
                { name: "Jaylen 'Fang' Torres", number: 23, position: "PF/C", height: "5'9\"", grade: "8th", bio: "The big man with soft hands and a mean streak on the boards. Jaylen owns the paint and isn't afraid to let everyone know it.", funFact: "Eats exactly 3 bananas before every game. No more, no less." }
            ]
        },
        "thunder-yetis": {
            name: "Thunder Yetis",
            shortName: "Yetis",
            emoji: "⛰️",
            conference: "inferno",
            primaryColor: "#1e3a5f",
            secondaryColor: "#60a5fa",
            accentColor: "#bfdbfe",
            wins: 4,
            losses: 3,
            pointsFor: 138,
            pointsAgainst: 132,
            streak: "W1",
            origin: "Legend has it, during a blizzard game at an outdoor court, a team played so hard the ground shook like thunder. Someone in the crowd yelled 'Those ain't kids, those are YETIS!' The name stuck. They play with the force of an avalanche and the mystery of a myth.",
            culture: "Yetis are all about brotherhood and toughness. They do everything together — practice, homework, video games. Their bond off the court is what makes them dangerous on it. Every game starts with their famous Yeti Stomp, a synchronized foot-stamp that gets the whole gym rumbling.",
            motto: "Shake the Ground. Own the Sound.",
            roster: [
                { name: "Brayden 'Quake' O'Brien", number: 4, position: "PG", height: "5'4\"", grade: "7th", bio: "Small but mighty, Brayden's speed and court vision make him the engine of the Yetis. He sees passes three steps ahead and makes the game look easy.", funFact: "Has never lost a game of knockout. Ever." },
                { name: "Carlos 'Avalanche' Ruiz", number: 34, position: "PF/C", height: "5'10\"", grade: "8th", bio: "The mountain in the middle. Carlos is the tallest player in the league and uses his size with surprising finesse. Catch-and-finish specialist.", funFact: "Can do 50 push-ups without stopping and brags about it daily." },
                { name: "Malik 'Rumble' Davis", number: 11, position: "SF/SG", height: "5'7\"", grade: "8th", bio: "The ultimate energy guy. Malik dives for every loose ball, contests every shot, and celebrates every bucket like it's game 7. Pure heart.", funFact: "His pregame playlist is 100% movie soundtracks. Says Hans Zimmer gets him locked in." },
                { name: "Noah 'Frost' Kim", number: 0, position: "SG", height: "5'5\"", grade: "7th", bio: "Ice in his veins when the game's on the line. Noah has hit more clutch shots than anyone in the league. When the pressure rises, he gets colder.", funFact: "Keeps a lucky penny in his left shoe for every game." }
            ]
        },
        "neon-phantoms": {
            name: "Neon Phantoms",
            shortName: "Phantoms",
            emoji: "👻",
            conference: "inferno",
            primaryColor: "#0d0d0d",
            secondaryColor: "#39ff14",
            accentColor: "#ff00ff",
            wins: 3,
            losses: 4,
            pointsFor: 130,
            pointsAgainst: 133,
            streak: "L1",
            origin: "The Neon Phantoms emerged from the glow of a Friday night session under neon court lights. The players moved so fast, all you could see were glowing streaks — like phantoms in the night. They play with flash, flair, and a style that's impossible to ignore.",
            culture: "Phantoms are the showtime squad. They believe basketball is art, and the court is their canvas. Behind-the-back passes, no-look dimes, poster dunks (well, poster layups — they're in middle school). They play to win, but they play to entertain too. Their warm-ups are basically a highlight reel.",
            motto: "Can't Guard What You Can't See.",
            roster: [
                { name: "Jordan 'Glitch' Simmons", number: 10, position: "PG/SG", height: "5'5\"", grade: "8th", bio: "Jordan's handles are so nasty they look like a video game glitch. He's the Phantoms' creative engine and the most fun player to watch in the league.", funFact: "Practices his crossover in front of a mirror for 20 minutes every night." },
                { name: "Aiden 'Neon' Park", number: 22, position: "SF", height: "5'7\"", grade: "8th", bio: "The heart and soul of the Phantoms. Aiden brings the energy and the drip every single game. Custom headbands, matching shoes — the whole package.", funFact: "Designs custom basketball shoes in his sketchbook. Plans to have a shoe deal by high school." },
                { name: "Elijah 'Wraith' Brooks", number: 3, position: "SG/SF", height: "5'6\"", grade: "7th", bio: "Silent assassin. Elijah doesn't say much but his midrange game speaks volumes. Automatic from the elbow, money from the wing.", funFact: "Reads a chapter of a book before every game to stay calm. Currently on Percy Jackson." },
                { name: "Ricky 'Flash' Dominguez", number: 99, position: "PG", height: "5'3\"", grade: "7th", bio: "The fastest player in the league, period. Ricky turns fast breaks into full-speed art. You blink, he scored.", funFact: "Won his school's 100m dash AND the spelling bee in the same week." }
            ]
        },
        "blaze-raptors": {
            name: "Blaze Raptors",
            shortName: "Raptors",
            emoji: "🦖",
            conference: "inferno",
            primaryColor: "#7f1d1d",
            secondaryColor: "#ef4444",
            accentColor: "#fbbf24",
            wins: 2,
            losses: 5,
            pointsFor: 118,
            pointsAgainst: 140,
            streak: "L2",
            origin: "When you mix prehistoric power with modern-day fire, you get the Blaze Raptors. Named after the fiercest predators to ever walk the earth, this squad plays with ancient fury and a burning desire to dominate. They were forged in the toughest rec league battles and rose from the ashes.",
            culture: "Raptors are the underdogs who never quit. They've faced every type of adversity and keep coming back hungrier. Their pregame chant — 'EXTINCT? NEVER!' — echoes through the gym. They play with a chip on their shoulder the size of a meteor.",
            motto: "Extinct? Never. We're Just Getting Started.",
            roster: [
                { name: "Dante 'Rex' Washington", number: 24, position: "PF/C", height: "5'8\"", grade: "8th", bio: "The alpha Raptor. Dante plays with controlled aggression and sets screens that feel like a T-Rex tackle. Physical, relentless, and always hungry for the W.", funFact: "Can name every dinosaur species from the Jurassic period. Don't test him." },
                { name: "Kobe 'Ember' Patel", number: 8, position: "PG/SG", height: "5'4\"", grade: "7th", bio: "Named after the legend himself, Kobe P. plays with that Mamba Mentality. Relentless work ethic, smooth midrange, and a killer instinct that belies his age.", funFact: "Watches one Kobe highlight video before every game. Non-negotiable." },
                { name: "Zion 'Claw' Henderson", number: 15, position: "SF", height: "5'7\"", grade: "8th", bio: "Zion's defense is suffocating. He got the nickname 'Claw' because once he locks onto you, there's no escape. Also a deadly slasher on offense.", funFact: "Has a collection of 47 basketball cards and his most prized is a LeBron rookie." },
                { name: "Andre 'Blaze' Thompson", number: 5, position: "SG/SF", height: "5'6\"", grade: "7th", bio: "The spark plug. Andre comes off the bench and immediately changes the game with his energy and shooting. When he catches fire, the Raptors are impossible to stop.", funFact: "Makes his own trail mix with exactly 7 ingredients. Calls it 'Blaze Fuel.'" }
            ]
        },
        "volt-krakens": {
            name: "Volt Krakens",
            shortName: "Krakens",
            emoji: "🐙",
            conference: "frost",
            primaryColor: "#0c4a6e",
            secondaryColor: "#06b6d4",
            accentColor: "#fde047",
            wins: 6,
            losses: 1,
            pointsFor: 155,
            pointsAgainst: 112,
            streak: "W5",
            origin: "Deep in the ocean of competition, the Volt Krakens were unleashed. Half electric, half mythical sea beast, this team was formed by a group of friends who dominated every playground in town. They realized together they were something monstrous — eight arms of basketball fury, electrified.",
            culture: "The Krakens are all about precision and power. They run their plays like a machine and execute with terrifying efficiency. Their pregame ritual involves each player touching tentacle-shaped wristbands and saying 'Release the Kraken!' It sounds goofy but when they're destroying you by 20, it hits different.",
            motto: "From the Deep. Beyond Your Reach.",
            roster: [
                { name: "Jaxon 'Surge' Williams", number: 2, position: "PG", height: "5'6\"", grade: "8th", bio: "The league's assist leader and the most electrifying point guard in the LBA. Jaxon sees the court like a chess board and is always three moves ahead.", funFact: "Built his own PC gaming rig and says it helps his reaction time on the court." },
                { name: "Isaiah 'Tentacle' Grant", number: 20, position: "SF/PF", height: "5'9\"", grade: "8th", bio: "Long arms, quick hands, and an ability to be everywhere at once. Isaiah leads the league in steals and makes opponents feel like they're being guarded by an octopus.", funFact: "Can eat an entire large pizza by himself and has done so after multiple wins." },
                { name: "Leo 'Depth' Nakamura", number: 33, position: "C/PF", height: "5'10\"", grade: "8th", bio: "The anchor. Leo controls the paint with patience and power. His hook shot is virtually unblockable and he boxes out like his life depends on it.", funFact: "Takes ice baths after every practice. Says it's 'Kraken protocol.'" },
                { name: "Mateo 'Volt' Espinoza", number: 9, position: "SG", height: "5'5\"", grade: "7th", bio: "Pure electricity. Mateo's shooting stroke is the smoothest in the league and he's got the green light from anywhere inside half court. Volume scorer with zero conscience.", funFact: "Keeps a shooting log of every shot he takes in practice. Currently at 47% from three." }
            ]
        },
        "iron-wolves": {
            name: "Iron Wolves",
            shortName: "Wolves",
            emoji: "🐺",
            conference: "frost",
            primaryColor: "#1c1917",
            secondaryColor: "#78716c",
            accentColor: "#a3e635",
            wins: 4,
            losses: 3,
            pointsFor: 135,
            pointsAgainst: 128,
            streak: "W2",
            origin: "The Iron Wolves were forged in steel — a team built on grit, toughness, and the wolf pack mentality. They don't have the flashiest plays or the biggest names, but they hunt as a pack and they never let up. Every game, they outwork you. That's the Iron Wolves way.",
            culture: "Pack mentality is everything. No one player is bigger than the team. They share the ball, they share the credit, and they share the blame. Before every game, they howl together. Yes, actually howl. And yes, it intimidates everyone in the gym. Their defensive intensity is the best in the league.",
            motto: "Run Together. Hunt Together. Win Together.",
            roster: [
                { name: "Dominic 'Alpha' Rivera", number: 6, position: "PG/SF", height: "5'7\"", grade: "8th", bio: "The leader of the pack. Dominic does everything — scores, defends, rebounds, and most importantly, makes everyone around him better. True alpha energy.", funFact: "Wakes up at 5:30 AM to practice ball handling before school. Every. Single. Day." },
                { name: "Kai 'Steel' Okafor", number: 14, position: "PF/C", height: "5'8\"", grade: "8th", bio: "Built like a tank with finesse like a guard. Kai is the team's enforcer and its secret weapon. His post moves are decades beyond his age.", funFact: "Watches NBA film study on YouTube for an hour every night. His favorite player is Giannis." },
                { name: "Ryan 'Tracker' Chen", number: 21, position: "SG", height: "5'4\"", grade: "7th", bio: "Ryan tracks his man like a wolf tracks prey — relentless, tireless, and with terrifying precision. Also has a sneaky pull-up jumper that catches defenders off guard.", funFact: "Runs a basketball stats Instagram account that has 800 followers." },
                { name: "Jermaine 'Howl' Jackson", number: 30, position: "SF/SG", height: "5'6\"", grade: "7th", bio: "The vocal leader and emotional engine. Jermaine's trash talk is legendary (but always respectful — Commissioner Goat's rules). His transition game is elite.", funFact: "Does a literal howl after every and-one. The refs have learned to allow it." }
            ]
        },
        "cosmic-dragons": {
            name: "Cosmic Dragons",
            shortName: "Dragons",
            emoji: "🐉",
            conference: "frost",
            primaryColor: "#1e1b4b",
            secondaryColor: "#8b5cf6",
            accentColor: "#f97316",
            wins: 3,
            losses: 4,
            pointsFor: 129,
            pointsAgainst: 131,
            streak: "L1",
            origin: "From beyond the stars, the Cosmic Dragons descended onto the court. This team was born when four kids realized they were all obsessed with space, dragons, and basketball — in that order. They combined their passions into the most mythical squad the LBA has ever seen. Their plays are named after constellations.",
            culture: "Imagination meets intensity. The Dragons play a style that looks like organized chaos but is actually brilliant strategy. They call their offense 'The Galaxy' — a motion-based system with constant movement, screens, and misdirection. Their team handshake takes 45 seconds and involves pretend fireballs.",
            motto: "Beyond the Stars. Above the Rim.",
            roster: [
                { name: "Tobias 'Comet' Foster", number: 17, position: "PG", height: "5'5\"", grade: "7th", bio: "Fast as a comet and twice as flashy. Tobias is the Dragons' floor general with a transition game that leaves defenders in the dust. His speed is otherworldly.", funFact: "Has a telescope in his room and can identify 30 constellations." },
                { name: "Devon 'Draco' Sullivan", number: 44, position: "SF/PF", height: "5'8\"", grade: "8th", bio: "The Dragon's heart and soul. Devon plays with fire — attacking the rim with no fear and defending with dragon-level ferocity. Named after the constellation, lives up to it.", funFact: "Draws dragons in his notebook during every class. His art teacher wants him to enter competitions." },
                { name: "Sam 'Nova' Goldstein", number: 12, position: "SG/SF", height: "5'6\"", grade: "8th", bio: "Sam's shooting goes supernova in big games. A streaky shooter who, when he's on, is the most dangerous scorer in the league. You just never know when the explosion is coming.", funFact: "Memorized the periodic table and says chemistry helps him understand shot angles." },
                { name: "Miles 'Orbit' Patterson", number: 7, position: "C/PF", height: "5'9\"", grade: "8th", bio: "Everything orbits around Miles in the paint. He's the gravitational center of the Dragons' offense with elite post moves and a surprisingly soft touch.", funFact: "Wants to be an astronaut AND play in the NBA. Says he'll figure out the logistics later." }
            ]
        },
        "storm-titans": {
            name: "Storm Titans",
            shortName: "Titans",
            emoji: "⚡",
            conference: "frost",
            primaryColor: "#312e81",
            secondaryColor: "#6366f1",
            accentColor: "#fbbf24",
            wins: 1,
            losses: 6,
            pointsFor: 108,
            pointsAgainst: 148,
            streak: "L3",
            origin: "The Storm Titans were created during the wildest thunderstorm of the summer. Four friends were stuck in a gym during a power outage and played the most intense game of their lives by emergency lighting. When the lights came back on, they decided — they ARE the storm. They play with the power of thunder and the flash of lightning.",
            culture: "Titans never give up. They might be at the bottom of the standings, but they play every game like it's the championship. Their energy is contagious, their effort is unmatched, and their improvement week-over-week is scary. Teams that overlook the Titans do so at their own risk. Storm's coming.",
            motto: "We ARE the Storm.",
            roster: [
                { name: "Caleb 'Thunder' Wright", number: 25, position: "PG/SG", height: "5'5\"", grade: "7th", bio: "Caleb plays with the volume turned all the way up. His energy is electric, his passes are creative, and his determination is unmatched. The ultimate competitor.", funFact: "Keeps a journal where he writes down one thing he learned from every game he plays." },
                { name: "Ahmad 'Lightning' Hassan", number: 18, position: "SF", height: "5'7\"", grade: "8th", bio: "Ahmad strikes fast and fades away. His fadeaway jumper is his signature, and when it's falling, defenders have no answer. A natural scorer learning to be a complete player.", funFact: "Speaks three languages: English, Arabic, and Basketball." },
                { name: "Trevor 'Bolt' Kowalski", number: 40, position: "SG/SF", height: "5'6\"", grade: "7th", bio: "Trevor is the ultimate spark plug off the bench. He brings defensive energy, hustle plays, and the occasional three-pointer that changes momentum.", funFact: "Collects vintage basketball jerseys. His prized possession is a Vince Carter Raptors jersey." },
                { name: "Brandon 'Clash' Nguyen", number: 50, position: "PF/C", height: "5'8\"", grade: "8th", bio: "Brandon plays bigger than his size with a non-stop motor and the best box-outs in the league. He may not score 20, but he'll grab 15 rebounds and make your life miserable.", funFact: "Does martial arts on the side and says it helps his footwork in the post." }
            ]
        }
    },

    // Head-to-head records: key is "teamA-vs-teamB" (alphabetical), value is [teamA_wins, teamB_wins]
    headToHead: {
        "blaze-raptors-vs-neon-phantoms": [1, 1],
        "blaze-raptors-vs-shadow-vipers": [0, 2],
        "blaze-raptors-vs-thunder-yetis": [1, 1],
        "neon-phantoms-vs-shadow-vipers": [1, 1],
        "neon-phantoms-vs-thunder-yetis": [1, 1],
        "shadow-vipers-vs-thunder-yetis": [2, 0],
        "cosmic-dragons-vs-iron-wolves": [1, 1],
        "cosmic-dragons-vs-storm-titans": [2, 0],
        "cosmic-dragons-vs-volt-krakens": [0, 2],
        "iron-wolves-vs-storm-titans": [2, 0],
        "iron-wolves-vs-volt-krakens": [1, 1],
        "storm-titans-vs-volt-krakens": [0, 2],
        // Cross-conference
        "blaze-raptors-vs-volt-krakens": [0, 1],
        "neon-phantoms-vs-iron-wolves": [0, 1],
        "shadow-vipers-vs-cosmic-dragons": [1, 0],
        "storm-titans-vs-thunder-yetis": [1, 0]
    },

    // Game results
    games: [
        // Week 1
        { week: 1, date: "Jan 11", home: "shadow-vipers", away: "blaze-raptors", homeScore: 21, awayScore: 14, status: "final" },
        { week: 1, date: "Jan 11", home: "thunder-yetis", away: "neon-phantoms", homeScore: 18, awayScore: 21, status: "final" },
        { week: 1, date: "Jan 11", home: "volt-krakens", away: "storm-titans", homeScore: 21, awayScore: 15, status: "final" },
        { week: 1, date: "Jan 11", home: "iron-wolves", away: "cosmic-dragons", homeScore: 21, awayScore: 18, status: "final" },

        // Week 2
        { week: 2, date: "Jan 18", home: "neon-phantoms", away: "blaze-raptors", homeScore: 21, awayScore: 17, status: "final" },
        { week: 2, date: "Jan 18", home: "shadow-vipers", away: "thunder-yetis", homeScore: 21, awayScore: 19, status: "final" },
        { week: 2, date: "Jan 18", home: "cosmic-dragons", away: "storm-titans", homeScore: 21, awayScore: 16, status: "final" },
        { week: 2, date: "Jan 18", home: "volt-krakens", away: "iron-wolves", homeScore: 21, awayScore: 18, status: "final" },

        // Week 3
        { week: 3, date: "Jan 25", home: "blaze-raptors", away: "thunder-yetis", homeScore: 21, awayScore: 19, status: "final" },
        { week: 3, date: "Jan 25", home: "shadow-vipers", away: "neon-phantoms", homeScore: 22, awayScore: 20, status: "final" },
        { week: 3, date: "Jan 25", home: "storm-titans", away: "iron-wolves", homeScore: 16, awayScore: 21, status: "final" },
        { week: 3, date: "Jan 25", home: "cosmic-dragons", away: "volt-krakens", homeScore: 18, awayScore: 21, status: "final" },

        // Week 4
        { week: 4, date: "Feb 1", home: "thunder-yetis", away: "blaze-raptors", homeScore: 21, awayScore: 15, status: "final" },
        { week: 4, date: "Feb 1", home: "neon-phantoms", away: "shadow-vipers", homeScore: 21, awayScore: 19, status: "final" },
        { week: 4, date: "Feb 1", home: "iron-wolves", away: "volt-krakens", homeScore: 21, awayScore: 19, status: "final" },
        { week: 4, date: "Feb 1", home: "storm-titans", away: "cosmic-dragons", homeScore: 15, awayScore: 21, status: "final" },

        // Week 5
        { week: 5, date: "Feb 8", home: "shadow-vipers", away: "blaze-raptors", homeScore: 21, awayScore: 16, status: "final" },
        { week: 5, date: "Feb 8", home: "thunder-yetis", away: "neon-phantoms", homeScore: 21, awayScore: 17, status: "final" },
        { week: 5, date: "Feb 8", home: "volt-krakens", away: "cosmic-dragons", homeScore: 24, awayScore: 18, status: "final" },
        { week: 5, date: "Feb 8", home: "iron-wolves", away: "storm-titans", homeScore: 21, awayScore: 14, status: "final" },

        // Week 6 — Cross-conference
        { week: 6, date: "Feb 15", home: "shadow-vipers", away: "cosmic-dragons", homeScore: 22, awayScore: 17, status: "final" },
        { week: 6, date: "Feb 15", home: "storm-titans", away: "thunder-yetis", homeScore: 21, awayScore: 19, status: "final" },
        { week: 6, date: "Feb 15", home: "volt-krakens", away: "blaze-raptors", homeScore: 21, awayScore: 14, status: "final" },
        { week: 6, date: "Feb 15", home: "neon-phantoms", away: "iron-wolves", homeScore: 13, awayScore: 21, status: "final" },

        // Week 7
        { week: 7, date: "Feb 22", home: "shadow-vipers", away: "thunder-yetis", homeScore: 21, awayScore: 18, status: "final" },
        { week: 7, date: "Feb 22", home: "neon-phantoms", away: "blaze-raptors", homeScore: 17, awayScore: 21, status: "final" },
        { week: 7, date: "Feb 22", home: "volt-krakens", away: "storm-titans", homeScore: 28, awayScore: 18, status: "final" },
        { week: 7, date: "Feb 22", home: "cosmic-dragons", away: "iron-wolves", homeScore: 21, awayScore: 13, status: "final" },

        // Week 8 — upcoming
        { week: 8, date: "Mar 1", home: "blaze-raptors", away: "shadow-vipers", homeScore: null, awayScore: null, status: "upcoming" },
        { week: 8, date: "Mar 1", home: "neon-phantoms", away: "thunder-yetis", homeScore: null, awayScore: null, status: "upcoming" },
        { week: 8, date: "Mar 1", home: "storm-titans", away: "volt-krakens", homeScore: null, awayScore: null, status: "upcoming" },
        { week: 8, date: "Mar 1", home: "iron-wolves", away: "cosmic-dragons", homeScore: null, awayScore: null, status: "upcoming" }
    ]
};

// Helper functions
function getTeam(teamId) {
    return LEAGUE_DATA.teams[teamId];
}

function getConference(confId) {
    return LEAGUE_DATA.conferences[confId];
}

function getTeamConference(teamId) {
    return LEAGUE_DATA.teams[teamId].conference;
}

function getHeadToHead(team1, team2) {
    const sorted = [team1, team2].sort();
    const key = sorted[0] + "-vs-" + sorted[1];
    const record = LEAGUE_DATA.headToHead[key];
    if (!record) return [0, 0];
    return sorted[0] === team1 ? record : [record[1], record[0]];
}

function getTeamGames(teamId) {
    return LEAGUE_DATA.games.filter(g => g.home === teamId || g.away === teamId);
}

function getTeamSchedule(teamId) {
    return getTeamGames(teamId).map(g => {
        const isHome = g.home === teamId;
        const opponent = isHome ? g.away : g.home;
        const teamScore = isHome ? g.homeScore : g.awayScore;
        const oppScore = isHome ? g.awayScore : g.homeScore;
        let result = null;
        if (g.status === "final") {
            result = teamScore > oppScore ? "W" : "L";
        }
        return {
            week: g.week,
            date: g.date,
            opponent: opponent,
            location: isHome ? "Home" : "Away",
            teamScore: teamScore,
            oppScore: oppScore,
            result: result,
            status: g.status
        };
    });
}

function calculateStandings(conferenceId) {
    const conf = LEAGUE_DATA.conferences[conferenceId];
    const standings = conf.teams.map(teamId => {
        const team = LEAGUE_DATA.teams[teamId];
        return {
            id: teamId,
            name: team.name,
            emoji: team.emoji,
            wins: team.wins,
            losses: team.losses,
            pointDiff: team.pointsFor - team.pointsAgainst,
            pointsFor: team.pointsFor,
            pointsAgainst: team.pointsAgainst,
            streak: team.streak,
            winPct: team.wins / (team.wins + team.losses)
        };
    });

    // Sort: wins desc, then head-to-head, then point differential
    standings.sort((a, b) => {
        // First: win percentage
        if (b.winPct !== a.winPct) return b.winPct - a.winPct;
        // Second: head-to-head
        const h2h = getHeadToHead(a.id, b.id);
        if (h2h[0] !== h2h[1]) return h2h[1] - h2h[0];
        // Third: point differential
        return b.pointDiff - a.pointDiff;
    });

    return standings;
}
