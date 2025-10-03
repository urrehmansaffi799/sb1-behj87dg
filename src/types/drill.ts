import { Drill } from '../types/drill';

export const drills: Drill[] = [
  // Goalkeeper Drills
  {
    id: 'gk-beginner-1',
    name: 'Basic Shot Stopping',
    position: 'goalkeeper',
    level: 'beginner',
    category: 'basic-passing',
    duration: '15-20 minutes',
    equipment: ['6-8 cones', '10-15 footballs', 'goal posts'],
    description: 'Fundamental shot-stopping technique development focusing on body position and hand placement.',
    instructions: [
      'Set up cones in a semicircle 12 yards from goal',
      'Goalkeeper starts in center of goal line',
      'Coach/player shoots from each cone position',
      'Focus on getting body behind the ball',
      'Use correct diving technique with hands first',
      'Complete 3 shots from each position'
    ],
    benefits: ['Improves basic shot-stopping technique', 'Develops quick reactions', 'Builds confidence'],
    variations: ['Increase shooting speed', 'Add lateral movement before shots'],
    setup: `
                    ┌─────────────┐
                    │      G      │ ← Goal
                    └─────────────┘
                          GK ← Goalkeeper
                    
                    🔴     🔴     🔴
                  🔴         🔴         🔴
                🔴             🔴             🔴
                
                🔴 = Cone positions (12 yards from goal)
                ⚽ = Footballs placed at each cone
    `,
    execution: `
    Phase 1: Setup Position
    GK stands center of goal line
    
    Phase 2: Shot Sequence
    🔴 → ⚽ → GK (dive/save)
    
    Movement Pattern:
    1. Ready position (knees bent, hands up)
    2. Quick step toward ball
    3. Dive with hands first
    4. Secure catch or parry to safety
    5. Quick recovery to center
    `
  },
  {
    id: 'gk-pro-1',
    name: 'Advanced Reflex Training',
    position: 'goalkeeper',
    level: 'pro',
    category: 'basic-passing',
    duration: '25-30 minutes',
    equipment: ['Reaction balls', '2 goals', '20 footballs', 'agility ladder'],
    description: 'High-intensity reflex and agility training simulating game situations.',
    instructions: [
      'Set up two mini goals 5 yards apart',
      'Goalkeeper works between goals with reaction balls',
      'Partner throws balls at varying heights and angles',
      'Complete agility ladder work between sets',
      'Add decision-making elements with colored cones',
      '30-second work intervals with 15-second rest'
    ],
    benefits: ['Elite-level reflex development', 'Improved agility', 'Enhanced decision-making under pressure'],
    variations: ['Add verbal commands', 'Include distribution after save'],
    setup: `
    ┌───┐     5yds     ┌───┐
    │ G │ ←─────────→ │ G │ Mini Goals
    └───┘             └───┘
           ╔═══════╗
           ║  GK   ║ ← Goalkeeper
           ╚═══════╝
    
    ═══════════════════════════
    Agility Ladder (nearby)
    
    🔴 🟡 🔵 ← Colored cones for decisions
    ⚽⚽⚽⚽⚽ ← Reaction balls
    `,
    execution: `
    Sequence:
    1. GK in center ready position
    2. Coach calls color + throws ball
    3. GK reacts to correct goal
    4. Make save/catch
    5. Quick ladder work (10 steps)
    6. Return to center
    
    Timing: 30s work / 15s rest
    Rounds: 8-10 total
    `
  },

  // Defender Drills
  {
    id: 'def-beginner-1',
    name: 'Basic Defensive Stance',
    position: 'defender',
    level: 'beginner',
    category: 'basic-passing',
    duration: '10-15 minutes',
    equipment: ['8 cones', '1 football'],
    description: 'Teaching proper defensive positioning and movement fundamentals.',
    instructions: [
      'Set up a 15x15 yard square with cones',
      'One player with ball, one defender',
      'Defender maintains proper stance (side-on, knees bent)',
      'Focus on containing rather than tackling',
      'Keep 2-yard distance from attacker',
      'Practice shuffling movements'
    ],
    benefits: ['Develops defensive positioning', 'Improves balance and stability', 'Builds tactical awareness'],
    variations: ['Add passive pressure', 'Include backing off movements'],
    setup: `
    🔴─────────────────🔴
    │                 │
    │                 │ 15 yards
    │        D        │
    │     ↙ ↘        │
    │   A ⚽           │
    │                 │
    │                 │
    🔴─────────────────🔴
         15 yards
    
    A = Attacker with ball
    D = Defender
    🔴 = Corner cones
    `,
    execution: `
    Defensive Stance:
    ┌─ Knees bent
    │  Eyes on ball
    D  Side-on position
    │  Arms balanced
    └─ Light on feet
    
    Movement:
    A ⚽ → (dribbles)
    D ← → (shuffles to contain)
    
    Key: Maintain 2-yard distance
    `
  },
  {
    id: 'def-academy-1',
    name: 'High Line Defensive System',
    position: 'defender',
    level: 'academy',
    category: 'basic-passing',
    duration: '30-35 minutes',
    equipment: ['12 cones', '6 footballs', 'bibs for 8 players'],
    description: 'Advanced defensive line coordination and offside trap execution.',
    instructions: [
      'Set up 40-yard channel with defensive line markers',
      'Practice stepping up in unison on command',
      'Work on communication and timing',
      'Include scenarios with through balls',
      'Focus on recovery runs when line is broken',
      'Incorporate pressing triggers'
    ],
    benefits: ['Advanced tactical understanding', 'Improved team coordination', 'Enhanced communication skills'],
    variations: ['Add crossing scenarios', 'Include set-piece defensive shape'],
    setup: `
    ←─────── 40 yards ───────→
    🔴                     🔴
    │                       │
    │  A1    A2    A3      │ ← Attacking players
    │                       │
    │ ⚽ ⚽ ⚽ ⚽ ⚽ ⚽        │ ← Through balls
    │                       │
    │ D1 ── D2 ── D3 ── D4 │ ← Defensive line
    │                       │
    🔴                     🔴
    
    🔴 = Channel markers
    ── = Defensive line (coordinated)
    `,
    execution: `
    Step-Up Sequence:
    1. "STEP!" command
    D1 D2 D3 D4 ↑↑↑↑ (move up together)
    
    2. Through ball played
    A2 ⚽ → (runs behind)
    
    3. Offside trap or recovery
    If successful: ✓ Offside
    If broken: D2 → (recovery run)
    
    Communication: Constant talking
    "STEP!" "HOLD!" "COVER!"
    `
  },

  // Midfielder Drills
  {
    id: 'mid-intermediate-1',
    name: 'Box-to-Box Transitions',
    position: 'midfielder',
    level: 'intermediate',
    category: 'basic-passing',
    duration: '20-25 minutes',
    equipment: ['4 goals', '10 cones', '8 footballs'],
    description: 'Developing stamina and technique for box-to-box midfielder role.',
    instructions: [
      'Set up two mini goals at each end of 30-yard channel',
      'Midfielder alternates between defending and attacking',
      'Include passing combinations in transition',
      'Focus on quick decision-making',
      'Maintain high tempo throughout',
      'Complete defensive action then sprint to attack'
    ],
    benefits: ['Builds match-specific endurance', 'Improves transition play', 'Develops tactical flexibility'],
    variations: ['Add time pressure', 'Include longer passing ranges'],
    setup: `
    ┌─G1─┐ ┌─G2─┐         ┌─G3─┐ ┌─G4─┐
    │    │ │    │ ←─30yds─→ │    │ │    │
    └────┘ └────┘         └────┘ └────┘
    Defensive End              Attacking End
    
    🔴 ← → 🔴 ← → 🔴 ← → 🔴 ← → 🔴
    Cone markers every 6 yards
    
                   M ← Midfielder
                 ↕ ↕ ↕
              Transition runs
    `,
    execution: `
    Phase 1: Defensive Action
    M ← (sprint to defend)
    Block shot at G1/G2
    
    Phase 2: Transition
    M → (immediate sprint)
    Receive pass in center
    
    Phase 3: Attack
    M ⚽ → G3 or G4
    Score/assist
    
    Repeat: 8-10 transitions
    Rest: 30 seconds between sets
    `
  },
  {
    id: 'mid-pro-1',
    name: 'Advanced Playmaking Under Pressure',
    position: 'midfielder',
    level: 'pro',
    category: 'basic-passing',
    duration: '25-30 minutes',
    equipment: ['20 cones', '15 footballs', '12 bibs'],
    description: 'Elite-level passing and decision-making under intense defensive pressure.',
    instructions: [
      'Set up 25x25 yard square with multiple zones',
      'Central midfielder receives ball under pressure from multiple angles',
      'Must find target players in specific zones',
      'Add time constraints and point scoring system',
      'Include various passing techniques (short, long, through balls)',
      'Rotate positions every 2 minutes'
    ],
    benefits: ['Elite passing accuracy', 'Improved decision-making speed', 'Enhanced spatial awareness'],
    variations: ['Reduce space', 'Add movement patterns for target players'],
    setup: `
    🔴─────────────────────🔴
    │ T1              T2  │
    │                     │
    │     P1    P2        │
    │       ↘  ↙          │ 25x25
    │         CM ⚽        │ yards
    │       ↗  ↖          │
    │     P3    P4        │
    │                     │
    │ T3              T4  │
    🔴─────────────────────🔴
    
    CM = Central Midfielder
    P1-4 = Pressure players
    T1-4 = Target players
    `,
    execution: `
    Sequence:
    1. CM receives ⚽
    2. P1,P2,P3,P4 → (close down)
    3. CM must find T1,T2,T3, or T4
    
    Passing Options:
    Short: T1 ← CM (5-10 yards)
    Long: T2 ← CM (15-20 yards)
    Through: T3 ← CM (between P3,P4)
    Switch: T4 ← CM (diagonal)
    
    Time Limit: 3 seconds max
    Points: Successful pass = 1pt
    `
  },

  // Forward Drills
  {
    id: 'fwd-beginner-1',
    name: 'Basic Finishing',
    position: 'forward',
    level: 'beginner',
    category: 'shooting',
    duration: '15-20 minutes',
    equipment: ['1 goal', '10 footballs', '6 cones'],
    description: 'Fundamental shooting technique and accuracy development.',
    instructions: [
      'Set up cones at various angles around penalty area',
      'Practice shooting with both feet',
      'Focus on accuracy over power initially',
      'Work on different finish types (placed, driven, chipped)',
      'Start stationary then add movement',
      'Aim for corners of goal'
    ],
    benefits: ['Improves shooting accuracy', 'Develops both-foot finishing', 'Builds confidence in front of goal'],
    variations: ['Add goalkeeper', 'Include first-time finishes'],
    setup: `
                ┌─────────────────┐
                │        G        │ ← Goal
                └─────────────────┘
                        GK
    
        🔴 ⚽           ⚽ 🔴
          ↘               ↙
    🔴 ⚽     ↘       ↙     ⚽ 🔴
        ↘       ↘ ↙       ↙
          ↘       F       ↙
            ↘           ↙
    🔴 ⚽       ↘   ↙       ⚽ 🔴
    
    F = Forward (shooting position)
    🔴 = Cone with football
    `,
    execution: `
    Shooting Sequence:
    1. F approaches cone
    2. Set ball with first touch
    3. Shoot with second touch
    
    Target Areas:
    ┌─────────────────┐
    │ ✓           ✓   │ ← Top corners
    │                 │
    │                 │
    │ ✓           ✓   │ ← Bottom corners
    └─────────────────┘
    
    Technique Focus:
    • Head up before shot
    • Plant foot beside ball
    • Follow through low
    `
  },
  {
    id: 'fwd-semi-pro-1',
    name: 'Clinical Finishing in Traffic',
    position: 'forward',
    level: 'semi-pro',
    category: 'shooting',
    duration: '20-25 minutes',
    equipment: ['1 goal', '15 footballs', '8 cones', 'mannequins'],
    description: 'Advanced finishing techniques in crowded penalty area situations.',
    instructions: [
      'Set up mannequins and cones to simulate defenders',
      'Receive crosses and through balls in tight spaces',
      'Practice quick shot preparation and release',
      'Work on shooting from various angles and distances',
      'Include volleys, half-volleys, and awkward bounces',
      'Focus on composure under pressure'
    ],
    benefits: ['Improved finishing in game situations', 'Better first touch under pressure', 'Enhanced composure'],
    variations: ['Add moving defenders', 'Include rebounds and second chances'],
    setup: `
            ┌─────────────────┐
            │        G        │ ← Goal
            └─────────────────┘
                    GK
    
        🤖     🤖     🤖
          ↘     ↓     ↙
    🔴      🤖  F  🤖      🔴
          ↗     ↑     ↖
        🤖     🤖     🤖
    
    F = Forward
    🤖 = Mannequins (defenders)
    🔴 = Cone (ball service points)
    ⚽ = Multiple balls around area
    `,
    execution: `
    Scenario 1: Cross Finish
    🔴 → ⚽ (cross)
    F moves between 🤖🤖
    Quick touch + finish
    
    Scenario 2: Through Ball
    🔴 → ⚽ (ground pass)
    F receives in tight space
    One/two touch finish
    
    Scenario 3: Rebound
    Initial shot → GK save
    ⚽ bounces to F
    Instant reaction finish
    
    Key: Minimal touches, maximum accuracy
    `
  },
  {
    id: 'mid-beginner-1',
    name: 'Basic Passing Accuracy',
    position: 'midfielder',
    level: 'beginner',
    category: 'basic-passing',
    duration: '15-20 minutes',
    equipment: ['8 cones', '4 footballs'],
    description: 'Developing accurate short and medium-range passing technique.',
    instructions: [
      'Set up 4 cone gates 10-15 yards apart',
      'Practice passing through gates with both feet',
      'Focus on weight and accuracy of pass',
      'Receive ball cleanly before next pass',
      'Start stationary then add movement',
      'Count successful passes through gates'
    ],
    benefits: ['Improves passing accuracy', 'Develops both-foot technique', 'Builds passing confidence'],
    variations: ['Reduce gate size', 'Add time pressure'],
    setup: `
    🔴─🔴        🔴─🔴
     G1    ⚽     G2
              ↗
            M1
          ↙   ↘
    🔴─🔴        🔴─🔴
     G4    ⚽     G3
              ↖
            M2
    
    M1, M2 = Midfielders
    G1-4 = Cone gates (2 yards wide)
    ⚽ = Footballs
    Distance: 10-15 yards between gates
    `,
    execution: `
    Passing Pattern:
    M1 → G1 → M2 (receive)
    M2 → G2 → M1 (receive)
    M1 → G3 → M2 (receive)
    M2 → G4 → M1 (receive)
    
    Technique Points:
    • Inside foot for accuracy
    • Follow through toward target
    • Receive with first touch away
    • Look up before passing
    
    Progression:
    Static → Walking → Jogging
    `
  },
  {
    id: 'def-pro-1',
    name: 'Elite 1v1 Defending',
    position: 'defender',
    level: 'pro',
    category: 'basic-passing',
    duration: '25-30 minutes',
    equipment: ['2 goals', '10 cones', '8 footballs'],
    description: 'Advanced 1v1 defending techniques against elite attackers.',
    instructions: [
      'Set up 20x15 yard channel with goals at each end',
      'Attacker tries to score, defender prevents and counter-attacks',
      'Focus on body positioning and timing of tackles',
      'Include various attacking scenarios (pace, skill, strength)',
      'Practice recovery defending and shepherding',
      'Rotate roles every 5 attempts'
    ],
    benefits: ['Elite defensive technique', 'Improved 1v1 success rate', 'Enhanced tactical intelligence'],
    variations: ['Add support defenders', 'Include crossing scenarios'],
    setup: `
    ┌─G1─┐ ←─ 20 yards ─→ ┌─G2─┐
    │    │                │    │
    └────┘                └────┘
    
    🔴                     🔴
    │                       │
    │         A ⚽           │ 15
    │           ↓           │ yards
    │           D           │
    │                       │
    🔴                     🔴
    
    A = Attacker (starts with ball)
    D = Defender
    Goals: A attacks G2, D counter to G1
    `,
    execution: `
    Phase 1: Approach
    A ⚽ → (dribbles toward G2)
    D ← (closes down, side-on)
    
    Phase 2: Engagement
    D positioning:
    ┌─ Low center of gravity
    │  Eyes on ball
    D  Jockey/contain
    │  Force to weak side
    └─ Stay on feet
    
    Phase 3: Action
    Win ball: D → ⚽ → G1
    Or force wide/back
    
    Success Rate Target: 70%+
    `
  },
  {
    id: 'gk-intermediate-1',
    name: 'Distribution Under Pressure',
    position: 'goalkeeper',
    level: 'intermediate',
    category: 'basic-passing',
    duration: '20-25 minutes',
    equipment: ['1 goal', '12 cones', '8 footballs', '6 bibs'],
    description: 'Developing accurate distribution while under pressure from opponents.',
    instructions: [
      'Set up target areas at various distances',
      'Goalkeeper receives back passes under pressure',
      'Must find target areas with throws, kicks, or passes',
      'Add passive then active pressure',
      'Include quick decision-making scenarios',
      'Practice both hands and feet distribution'
    ],
    benefits: ['Improved distribution accuracy', 'Better decision-making under pressure', 'Enhanced game management'],
    variations: ['Reduce target sizes', 'Add time constraints'],
    setup: `
                ┌─────────────┐
                │      G      │ ← Goal
                └─────────────┘
                      GK
    
    🔴─🔴 T1 (Short)    🔴─🔴 T2 (Short)
      ↑ 15yds            ↑ 15yds
    
          P1 ⚽ → GK ← ⚽ P2
                ↓
    
    🔴─🔴 T3 (Medium)   🔴─🔴 T4 (Medium)
      ↑ 30yds            ↑ 30yds
    
    🔴─🔴 T5 (Long)     🔴─🔴 T6 (Long)
      ↑ 50yds            ↑ 50yds
    
    P1,P2 = Pressure players
    T1-6 = Target areas
    `,
    execution: `
    Scenario Sequence:
    1. P1 passes back to GK
    2. P2 applies pressure
    3. GK must find target area
    
    Distribution Options:
    Throw: T1, T2 (underarm/overarm)
    Kick: T3, T4 (driven/placed)
    Long: T5, T6 (goal kick style)
    
    Decision Factors:
    • Pressure level
    • Target availability  
    • Field position
    • Game situation
    
    Success: 8/10 accurate
    `
  }
];