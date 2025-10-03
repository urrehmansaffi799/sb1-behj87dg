import { Drill } from '../types/drill';

export const drills: Drill[] = [
  // Goalkeeper Drills
  {
    id: 'gk-beginner-1',
    name: 'Basic Shot Stopping',
    position: 'goalkeeper',
    level: 'beginner',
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
  },

  // BASIC DRIBBLING DRILLS (20 drills)
  {
    id: 'drib-beginner-1',
    name: 'Cone Weaving',
    position: 'midfielder',
    level: 'beginner',
    category: 'basic-dribbling',
    duration: '10-15 minutes',
    equipment: ['6 cones', '1 football'],
    description: 'Basic dribbling through cones using inside of both feet.',
    instructions: [
      'Set up 6 cones in a straight line, 2 yards apart',
      'Dribble through using only inside of feet',
      'Keep ball close to feet',
      'Use both left and right foot',
      'Complete 5 runs, rest, repeat',
      'Focus on control over speed initially'
    ],
    benefits: ['Improves close ball control', 'Develops both feet', 'Builds confidence with ball'],
    variations: ['Use outside of feet', 'Add time pressure'],
    setup: `
    Start → 🔴 ── 🔴 ── 🔴 ── 🔴 ── 🔴 ── 🔴 → Finish
           2yds  2yds  2yds  2yds  2yds
    
    Player starts with ball at "Start"
    Weave through cones using inside foot touches
    🔴 = Cones (6 total)
    ⚽ = Ball path between cones
    `,
    execution: `
    Movement Pattern:
    P ⚽ → (approach cone 1)
    ↘ (inside right foot around cone)
    ↙ (inside left foot around cone 2)
    ↘ (inside right foot around cone 3)
    Continue alternating...
    
    Key Points:
    • Small touches
    • Ball stays within 1 yard
    • Head up between touches
    • Smooth rhythm
    `
  },
  {
    id: 'drib-beginner-2',
    name: 'Stop and Go',
    position: 'forward',
    level: 'beginner',
    category: 'basic-dribbling',
    duration: '10-12 minutes',
    equipment: ['4 cones', '1 football'],
    description: 'Learning to change pace while maintaining ball control.',
    instructions: [
      'Set up 4 cones in a square, 5 yards apart',
      'Dribble to each cone and stop completely',
      'Accelerate to next cone',
      'Practice stopping with sole of foot',
      'Complete 3 laps clockwise, 3 counter-clockwise',
      'Focus on clean stops and quick starts'
    ],
    benefits: ['Develops pace variation', 'Improves stopping technique', 'Builds acceleration with ball'],
    variations: ['Add direction changes', 'Include fake stops'],
    setup: `
    🔴 ────── 5yds ────── 🔴
    │                    │
    │                    │
    5yds    P ⚽         5yds
    │                    │
    │                    │
    🔴 ────── 5yds ────── 🔴
    
    P = Player starting position
    Movement: Clockwise then counter-clockwise
    Stop completely at each cone
    `,
    execution: `
    Phase 1: Approach
    P ⚽ → (dribble toward cone)
    
    Phase 2: Stop
    ⚽ ■ (sole of foot stop)
    Complete stop for 1 second
    
    Phase 3: Accelerate
    ⚽ → (quick acceleration)
    
    Timing: Stop-1sec-Go
    Focus: Clean stops, explosive starts
    `
  },
  {
    id: 'drib-beginner-3',
    name: 'Inside-Outside Touch',
    position: 'midfielder',
    level: 'beginner',
    category: 'basic-dribbling',
    duration: '8-10 minutes',
    equipment: ['2 cones', '1 football'],
    description: 'Basic foot skill using inside and outside of same foot.',
    instructions: [
      'Place 2 cones 10 yards apart',
      'Dribble using only right foot - inside then outside touch',
      'Keep ball moving in straight line',
      'Complete 5 runs with right foot',
      'Complete 5 runs with left foot',
      'Focus on smooth rhythm'
    ],
    benefits: ['Develops foot coordination', 'Improves ball manipulation', 'Builds single-foot control'],
    variations: ['Increase pace', 'Add pressure from partner'],
    setup: `
    Start 🔴 ←─── 10 yards ───→ 🔴 Finish
           P ⚽
    
    Ball path: Straight line between cones
    Touch pattern: Inside-Outside-Inside-Outside
    Use same foot for entire run
    `,
    execution: `
    Right Foot Pattern:
    ⚽ ↗ (inside touch)
    ⚽ ↖ (outside touch)  
    ⚽ ↗ (inside touch)
    ⚽ ↖ (outside touch)
    
    Rhythm: Touch-Touch-Touch-Touch
    Keep ball in 2-yard corridor
    Maintain forward momentum
    `
  },
  {
    id: 'drib-beginner-4',
    name: 'L-Shape Dribbling',
    position: 'defender',
    level: 'beginner',
    category: 'basic-dribbling',
    duration: '12-15 minutes',
    equipment: ['3 cones', '1 football'],
    description: 'Learning to change direction while dribbling.',
    instructions: [
      'Set up 3 cones in L-shape: 8 yards forward, then 8 yards right',
      'Dribble forward to middle cone',
      'Make sharp right turn using outside of right foot',
      'Continue to final cone',
      'Return using left turns',
      'Complete 6 repetitions'
    ],
    benefits: ['Improves direction changes', 'Develops turning technique', 'Builds spatial awareness'],
    variations: ['Make L-shapes in different directions', 'Add speed variations'],
    setup: `
    Start 🔴
          │
          │ 8 yards
          ↓
          🔴 ────→ 8 yards ────→ 🔴 Finish
          Turn Point
    
    P starts with ball at Start cone
    Sharp 90-degree turn at middle cone
    Use outside of foot for turns
    `,
    execution: `
    Phase 1: Forward Run
    P ⚽ ↓ (dribble to turn point)
    
    Phase 2: Turn
    ⚽ ↻ (outside right foot)
    Sharp 90-degree change
    
    Phase 3: Continue
    ⚽ → (dribble to finish)
    
    Key: Tight turn, maintain control
    `
  },
  {
    id: 'drib-intermediate-1',
    name: 'Step-Over Sequence',
    position: 'forward',
    level: 'intermediate',
    category: 'basic-dribbling',
    duration: '15-18 minutes',
    equipment: ['5 cones', '1 football', '1 mannequin'],
    description: 'Learning step-over moves to beat defenders.',
    instructions: [
      'Set up 5 cones in zigzag pattern, 3 yards apart',
      'Place mannequin at cone 3',
      'Perform step-over move at each cone',
      'Use both feet for step-overs',
      'Accelerate after each move',
      'Complete 8 runs total'
    ],
    benefits: ['Develops deception skills', 'Improves body feints', 'Builds 1v1 confidence'],
    variations: ['Add double step-overs', 'Include defender pressure'],
    setup: `
    🔴     🔴     🤖     🔴     🔴
     1  ↗   2  ↖   3  ↗   4  ↖   5
       3yds   3yds   3yds   3yds
    
    P starts at cone 1
    🤖 = Mannequin at cone 3
    Zigzag pattern with step-overs
    `,
    execution: `
    Step-Over Technique:
    1. Approach cone
    2. Plant outside foot near ball
    3. Step over ball (fake direction)
    4. Push ball opposite way
    5. Accelerate past cone
    
    At Mannequin:
    ⚽ ← (step-over left)
    ⚽ → (push right, accelerate)
    `
  },
  {
    id: 'drib-intermediate-2',
    name: 'Cut and Turn Drill',
    position: 'midfielder',
    level: 'intermediate',
    category: 'basic-dribbling',
    duration: '12-15 minutes',
    equipment: ['6 cones', '1 football'],
    description: 'Mastering sharp cuts and turns with the ball.',
    instructions: [
      'Set up 6 cones in two parallel lines, 4 yards apart',
      'Dribble to first cone, make sharp cut inside',
      'Dribble to opposite cone, cut back',
      'Use inside and outside cuts alternately',
      'Keep ball close during cuts',
      'Complete 4 full sequences'
    ],
    benefits: ['Improves cutting technique', 'Develops quick direction changes', 'Builds agility with ball'],
    variations: ['Reduce space between cones', 'Add time limits'],
    setup: `
    🔴     🔴     🔴
     1      3      5
      ↘    ↗    ↘
       ↗  ↙    ↗
     2      4      6
    🔴     🔴     🔴
    ←─ 4yds ─→
    
    P starts at cone 1
    Cut pattern: 1→2→3→4→5→6
    Sharp cuts at each cone
    `,
    execution: `
    Cut Technique:
    Approach: ⚽ → (toward cone)
    Plant: ■ (outside foot plants)
    Cut: ⚽ ↙ (inside foot cuts)
    Accelerate: ⚽ → (quick exit)
    
    Alternate: Inside cuts, Outside cuts
    Keep ball within 1 yard
    `
  },
  {
    id: 'drib-intermediate-3',
    name: 'Fake Shot Dribble',
    position: 'forward',
    level: 'intermediate',
    category: 'basic-dribbling',
    duration: '10-12 minutes',
    equipment: ['4 cones', '1 football', '1 goal'],
    description: 'Using fake shots to create dribbling opportunities.',
    instructions: [
      'Set up 4 cones leading to goal, 5 yards apart',
      'At each cone, perform fake shot then dribble',
      'Sell the fake with full body movement',
      'Change direction after fake',
      'Finish with real shot at goal',
      'Complete 6 repetitions'
    ],
    benefits: ['Develops deception skills', 'Improves shooting fakes', 'Builds finishing confidence'],
    variations: ['Add goalkeeper', 'Include fake pass moves'],
    setup: `
    🔴 ── 5yds ── 🔴 ── 5yds ── 🔴 ── 5yds ── 🔴 ── 5yds ── ┌─G─┐
     1            2            3            4                  │   │
                                                              └───┘
    P starts at cone 1
    Fake shot at each cone
    Real shot at goal from cone 4
    `,
    execution: `
    Fake Shot Sequence:
    1. Approach ball
    2. Draw back shooting foot
    3. Plant beside ball (fake)
    4. Push ball to side
    5. Accelerate away
    
    Body Language:
    • Look at goal
    • Lean back slightly
    • Full backswing motion
    • Quick direction change
    `
  },
  {
    id: 'drib-intermediate-4',
    name: 'Pressure Dribbling',
    position: 'midfielder',
    level: 'intermediate',
    category: 'basic-dribbling',
    duration: '15-20 minutes',
    equipment: ['8 cones', '1 football', '2 bibs'],
    description: 'Dribbling under passive defensive pressure.',
    instructions: [
      'Set up 20x15 yard rectangle with cones',
      'One player dribbles, two apply passive pressure',
      'Dribbler must keep ball for 30 seconds',
      'Defenders can only jockey, no tackling',
      'Use all dribbling moves learned',
      'Rotate roles every attempt'
    ],
    benefits: ['Applies skills under pressure', 'Improves decision-making', 'Builds game confidence'],
    variations: ['Reduce space', 'Allow light tackling'],
    setup: `
    🔴─────────────────🔴
    │                 │
    │    D1       D2  │ 15yds
    │                 │
    │        P ⚽      │
    │                 │
    🔴─────────────────🔴
           20yds
    
    P = Dribbler with ball
    D1, D2 = Passive defenders
    Keep ball in rectangle
    `,
    execution: `
    Dribbler Objectives:
    • Keep possession 30 seconds
    • Use variety of moves
    • Change direction frequently
    • Protect ball with body
    
    Defender Rules:
    • Jockey only (no tackling)
    • Apply pressure
    • Force to edges
    
    Success: 30-second possession
    `
  },
  {
    id: 'drib-semi-pro-1',
    name: 'Advanced Skill Combination',
    position: 'forward',
    level: 'semi-pro',
    category: 'basic-dribbling',
    duration: '18-22 minutes',
    equipment: ['6 cones', '1 football', '3 mannequins'],
    description: 'Combining multiple dribbling skills in sequence.',
    instructions: [
      'Set up course with 3 mannequins and 6 cones',
      'Perform different skill at each station',
      'Station 1: Step-over + acceleration',
      'Station 2: Cut + fake shot',
      'Station 3: Double touch + finish',
      'Complete sequence smoothly',
      'Time each run for improvement'
    ],
    benefits: ['Combines multiple skills', 'Improves skill transitions', 'Develops game-like movements'],
    variations: ['Change skill combinations', 'Add time pressure'],
    setup: `
    Start 🔴 ── 8yds ── 🤖 ── 6yds ── 🤖 ── 6yds ── 🤖 ── 8yds ── ┌─G─┐
           1         S1        S2        S3                      │   │
                                                                └───┘
    
    S1: Step-over station
    S2: Cut + fake shot station  
    S3: Double touch + finish
    🤖 = Mannequins as defenders
    `,
    execution: `
    Station 1 (Step-over):
    ⚽ ← (step-over left)
    ⚽ → (push right, accelerate)
    
    Station 2 (Cut + Fake):
    ⚽ ↑ (fake shot motion)
    ⚽ ↙ (cut inside)
    
    Station 3 (Double Touch):
    ⚽ ↗ (first touch)
    ⚽ ↖ (second touch)
    ⚽ → Goal (finish)
    
    Target Time: Under 15 seconds
    `
  },
  {
    id: 'drib-semi-pro-2',
    name: '1v1 Dribbling Gates',
    position: 'forward',
    level: 'semi-pro',
    category: 'basic-dribbling',
    duration: '20-25 minutes',
    equipment: ['12 cones', '1 football', '2 bibs'],
    description: 'Competitive 1v1 dribbling through multiple gates.',
    instructions: [
      'Set up 6 gates (2 cones each) randomly in 25x25 area',
      'Attacker tries to dribble through gates',
      'Defender tries to prevent and win ball',
      'Score 1 point per gate dribbled through',
      'Play for 45 seconds then switch roles',
      'First to 5 points wins'
    ],
    benefits: ['Develops 1v1 skills', 'Improves competitive dribbling', 'Builds game awareness'],
    variations: ['Reduce gate sizes', 'Add multiple balls'],
    setup: `
    🔴─────────────────────🔴
    │  🔴─🔴         🔴─🔴 │
    │    G1           G2  │
    │                     │ 25x25
    │ 🔴─🔴    A ⚽    D   │ yards
    │   G3               │
    │        🔴─🔴  🔴─🔴  │
    │          G4    G5   │
    │    🔴─🔴             │
    │      G6             │
    🔴─────────────────────🔴
    
    A = Attacker, D = Defender
    G1-G6 = Gates (2 yards wide)
    `,
    execution: `
    Attacker Strategy:
    • Identify open gates
    • Use body feints
    • Change pace/direction
    • Protect ball from defender
    
    Scoring:
    ⚽ → G1 = 1 point
    ⚽ → G2 = 1 point
    Continue...
    
    Game: 45 seconds per round
    Winner: First to 5 points
    `
  },
  {
    id: 'drib-academy-1',
    name: 'Elite Skill Circuit',
    position: 'forward',
    level: 'academy',
    category: 'basic-dribbling',
    duration: '25-30 minutes',
    equipment: ['10 cones', '1 football', '4 mannequins', '1 goal'],
    description: 'Advanced dribbling circuit with multiple skill stations.',
    instructions: [
      'Set up 4-station circuit with different skills',
      'Station 1: Elastico around mannequin',
      'Station 2: Roulette turn between cones',
      'Station 3: Stepover + cut combination',
      'Station 4: Finish under pressure',
      'Complete circuit 3 times',
      'Rest 60 seconds between circuits'
    ],
    benefits: ['Masters advanced skills', 'Improves skill execution speed', 'Develops elite technique'],
    variations: ['Add time constraints', 'Include live defenders'],
    setup: `
    Station 1: Elastico
    🔴 ── 🤖 ── 🔴
    
    Station 2: Roulette  
    🔴 ─ 🔴 ─ 🔴
    
    Station 3: Step+Cut
    🔴 ── 🤖 ── 🔴
    
    Station 4: Finish
    🤖 ── ┌─G─┐
          │   │
          └───┘
    
    Complete all 4 stations in sequence
    `,
    execution: `
    Station 1 - Elastico:
    ⚽ → (outside foot fake)
    ⚽ ← (inside foot cut)
    Quick acceleration past mannequin
    
    Station 2 - Roulette:
    ⚽ ↻ (360-degree turn)
    Use sole and inside foot
    
    Station 3 - Step+Cut:
    ⚽ ← (stepover)
    ⚽ ↙ (sharp cut)
    
    Station 4 - Finish:
    Beat mannequin + shoot
    Target: Top corner
    `
  },
  {
    id: 'drib-academy-2',
    name: 'High-Speed Dribbling',
    position: 'forward',
    level: 'academy',
    category: 'basic-dribbling',
    duration: '20-25 minutes',
    equipment: ['8 cones', '1 football', 'stopwatch'],
    description: 'Maintaining ball control at high speeds.',
    instructions: [
      'Set up 40-yard sprint course with 8 cones',
      'Dribble at maximum speed while maintaining control',
      'Ball must not go more than 2 yards from feet',
      'Use longer touches for speed',
      'Time each run',
      'Target: Under 8 seconds with control'
    ],
    benefits: ['Develops speed with ball', 'Improves touch at pace', 'Builds match-speed control'],
    variations: ['Add direction changes', 'Include finishing'],
    setup: `
    Start 🔴 ─ 🔴 ─ 🔴 ─ 🔴 ─ 🔴 ─ 🔴 ─ 🔴 ─ 🔴 Finish
           5yds 5yds 5yds 5yds 5yds 5yds 5yds
           ←────────── 40 yards total ──────────→
    
    P starts with ball at Start
    Sprint dribble through all cones
    Maintain control throughout
    `,
    execution: `
    Speed Dribbling Technique:
    • Longer touches (3-4 yards)
    • Use laces for power
    • Keep ball slightly ahead
    • Pump arms for speed
    • Stay low and balanced
    
    Control Points:
    ✓ Ball stays within 2 yards
    ✓ No loss of possession
    ✓ Smooth rhythm
    
    Target: Sub-8 seconds
    `
  },
  {
    id: 'drib-pro-1',
    name: 'Elite 1v1 Mastery',
    position: 'forward',
    level: 'pro',
    category: 'basic-dribbling',
    duration: '25-30 minutes',
    equipment: ['4 cones', '1 football', '2 goals', '2 bibs'],
    description: 'Professional-level 1v1 dribbling with multiple objectives.',
    instructions: [
      'Set up 20x15 yard area with goals at each end',
      'Attacker must beat defender and score',
      'Defender can counter-attack if wins ball',
      'Use all advanced dribbling techniques',
      'Play to 5 goals, then switch roles',
      'Track success rate and time to beat defender'
    ],
    benefits: ['Perfects 1v1 technique', 'Develops game intelligence', 'Builds elite confidence'],
    variations: ['Add second defender', 'Include crossing options'],
    setup: `
    ┌─G1─┐ ←─── 20 yards ───→ ┌─G2─┐
    │    │                   │    │
    └────┘                   └────┘
    
    🔴                       🔴
    │                         │
    │         A ⚽       D     │ 15
    │                         │ yards
    🔴                       🔴
    
    A attacks G2, D defends + can counter to G1
    Professional-level intensity
    `,
    execution: `
    Attacker Options:
    1. Speed: Knock ball past + sprint
    2. Skill: Elastico/stepover/cut
    3. Power: Shield + turn
    4. Deception: Fake shot/pass
    
    Success Metrics:
    • Beat defender in <3 seconds
    • Score within 5 seconds
    • 70%+ success rate
    
    Pro Standards:
    ✓ Variety of techniques
    ✓ Quick decision-making
    ✓ Clinical finishing
    `
  },
  {
    id: 'drib-pro-2',
    name: 'Pressure Cooker Dribbling',
    position: 'midfielder',
    level: 'pro',
    category: 'basic-dribbling',
    duration: '20-25 minutes',
    equipment: ['8 cones', '1 football', '4 bibs'],
    description: 'Maintaining possession under intense pressure from multiple defenders.',
    instructions: [
      'Set up 15x15 yard square',
      'One player with ball vs 3 defenders',
      'Must keep possession for 20 seconds',
      'Defenders apply maximum pressure',
      'Use all surfaces and skills',
      'Rotate roles every attempt'
    ],
    benefits: ['Develops press resistance', 'Improves decision-making under pressure', 'Builds elite ball retention'],
    variations: ['Reduce space to 12x12', 'Add passing targets'],
    setup: `
    🔴─────────────────🔴
    │  D1         D2  │
    │                 │
    │      P ⚽        │ 15x15
    │                 │ yards
    │         D3      │
    🔴─────────────────🔴
    
    P = Player with ball
    D1,D2,D3 = Defenders (maximum pressure)
    Keep ball in square for 20 seconds
    `,
    execution: `
    Survival Techniques:
    • Quick touches
    • Body shields
    • Direction changes
    • Skill moves
    • Use all surfaces
    
    Defender Pressure:
    • Constant closing down
    • Force to corners
    • No easy touches
    
    Success: 20-second retention
    Elite Standard: 80% success rate
    `
  },
  {
    id: 'drib-pro-3',
    name: 'Match Simulation Dribbling',
    position: 'forward',
    level: 'pro',
    category: 'basic-dribbling',
    duration: '30-35 minutes',
    equipment: ['12 cones', '2 footballs', '1 goal', '6 bibs'],
    description: 'Game-realistic dribbling scenarios with multiple phases.',
    instructions: [
      'Set up half-field with various scenarios',
      'Phase 1: Receive ball under pressure',
      'Phase 2: Dribble through midfield traffic',
      'Phase 3: Beat final defender and finish',
      'Include fatigue by running between attempts',
      'Complete 10 scenarios with 80% success rate'
    ],
    benefits: ['Replicates match conditions', 'Develops game-specific skills', 'Builds elite performance standards'],
    variations: ['Add goalkeeper', 'Include team-mate support'],
    setup: `
    ┌─────────────────────────┐
    │            G            │ ← Goal
    └─────────────────────────┘
    
    Phase 3: 🤖 ← Final defender
              ↑
    Phase 2: 🤖 🤖 ← Midfield traffic
              ↑
    Phase 1: P ⚽ ← Receive under pressure
             D ← Pressure defender
    
    Complete sequence: Receive → Dribble → Beat → Score
    `,
    execution: `
    Phase 1: Reception
    • Receive with back to goal
    • Turn under pressure
    • Protect ball
    
    Phase 2: Progression
    • Dribble through traffic
    • Use skills to beat players
    • Maintain forward momentum
    
    Phase 3: Finishing
    • Beat final defender
    • Compose for finish
    • Clinical execution
    
    Pro Standard: 8/10 success
    `
  },
  {
    id: 'drib-pro-4',
    name: 'Fatigue Dribbling Test',
    position: 'midfielder',
    level: 'pro',
    category: 'basic-dribbling',
    duration: '25-30 minutes',
    equipment: ['10 cones', '1 football', 'stopwatch'],
    description: 'Maintaining dribbling quality under physical fatigue.',
    instructions: [
      'Set up technical dribbling course',
      'Complete course fresh (baseline time)',
      'Perform high-intensity running for 2 minutes',
      'Immediately repeat dribbling course',
      'Compare times and technical quality',
      'Repeat 4 cycles with decreasing rest'
    ],
    benefits: ['Tests fatigue resistance', 'Improves late-game performance', 'Builds mental toughness'],
    variations: ['Increase fatigue protocols', 'Add decision-making elements'],
    setup: `
    Technical Course:
    Start 🔴 ─ 🤖 ─ 🔴 ─ 🤖 ─ 🔴 ─ 🤖 ─ 🔴 Finish
           S1      S2      S3      
    
    S1: Stepover + acceleration
    S2: Cut + fake shot  
    S3: Roulette + finish
    
    Fatigue Protocol:
    2min high-intensity → Course → Rest → Repeat
    `,
    execution: `
    Baseline (Fresh):
    Complete course with perfect technique
    Record time and quality score
    
    Fatigue Cycles:
    Cycle 1: 2min run → Course (90s rest)
    Cycle 2: 2min run → Course (60s rest)
    Cycle 3: 2min run → Course (30s rest)
    Cycle 4: 2min run → Course (no rest)
    
    Success Criteria:
    • Maintain 90% of baseline time
    • No technical errors
    • Consistent quality under fatigue
    `
  },

  // BASIC BALL CONTROL DRILLS (20 drills)
  {
    id: 'control-beginner-1',
    name: 'Juggling Basics',
    position: 'midfielder',
    level: 'beginner',
    category: 'basic-ball-control',
    duration: '10-15 minutes',
    equipment: ['1 football'],
    description: 'Learning basic juggling with feet to develop touch.',
    instructions: [
      'Start by dropping ball and catching after one bounce',
      'Progress to juggling with dominant foot only',
      'Keep ball below knee height',
      'Use inside of foot for control',
      'Target: 10 consecutive juggles',
      'Practice both feet when comfortable'
    ],
    benefits: ['Develops first touch', 'Improves ball familiarity', 'Builds coordination'],
    variations: ['Add thigh and head', 'Set juggling targets'],
    setup: `
    Open space needed (5x5 yards minimum)
    
    P ⚽ ← Player with ball
    
    Progression:
    1. Drop → Bounce → Catch
    2. Drop → Foot → Catch  
    3. Drop → Foot → Foot → Catch
    4. Continuous juggling
    
    Focus: Soft touches, control
    `,
    execution: `
    Technique Points:
    • Relaxed ankle
    • Contact with inside foot
    • Ball stays below knee
    • Eyes on ball
    • Balanced body position
    
    Progression Targets:
    Week 1: 5 juggles
    Week 2: 10 juggles  
    Week 3: 20 juggles
    Week 4: Both feet
    
    Common Errors:
    ✗ Too much power
    ✗ Stiff ankle
    ✗ Ball too high
    `
  },
  {
    id: 'control-beginner-2',
    name: 'Wall Passing',
    position: 'defender',
    level: 'beginner',
    category: 'basic-ball-control',
    duration: '12-15 minutes',
    equipment: ['1 football', 'wall or rebounder'],
    description: 'Using wall to practice first touch and passing.',
    instructions: [
      'Stand 5 yards from wall',
      'Pass ball against wall with inside foot',
      'Control return with first touch',
      'Pass back immediately with second touch',
      'Complete 20 passes with each foot',
      'Focus on clean first touches'
    ],
    benefits: ['Improves first touch', 'Develops passing accuracy', 'Builds rhythm'],
    variations: ['Vary distance from wall', 'Use different surfaces'],
    setup: `
    ████████████ ← Wall
    
         ↑ ⚽ ↓
         5 yards
           P
    
    P = Player position
    ⚽ = Ball path to/from wall
    Pass → Control → Pass rhythm
    `,
    execution: `
    Passing Technique:
    • Inside foot contact
    • Follow through to wall
    • Consistent power
    
    Control Technique:
    • Soft first touch
    • Touch away from body
    • Prepare for next pass
    
    Rhythm: Pass-Control-Pass
    Target: 20 clean sequences
    No bounces on control
    `
  },
  {
    id: 'control-beginner-3',
    name: 'Cone Control',
    position: 'midfielder',
    level: 'beginner',
    category: 'basic-ball-control',
    duration: '8-12 minutes',
    equipment: ['4 cones', '1 football'],
    description: 'Controlling ball to specific targets around cones.',
    instructions: [
      'Set up 4 cones in square, 3 yards apart',
      'Stand in center with ball',
      'Pass ball to each cone and control return',
      'Use different surfaces for control',
      'Complete circuit clockwise then counter-clockwise',
      'Focus on accuracy to cone targets'
    ],
    benefits: ['Improves passing accuracy', 'Develops control with different surfaces', 'Builds spatial awareness'],
    variations: ['Reduce cone spacing', 'Add time pressure'],
    setup: `
    🔴 ────── 3yds ────── 🔴
    │                    │
    │                    │
    3yds      P ⚽       3yds
    │                    │
    │                    │
    🔴 ────── 3yds ────── 🔴
    
    P = Player in center
    Pass to each cone in sequence
    Control ball back to center
    `,
    execution: `
    Sequence:
    1. Pass to cone 1
    2. Control return to center
    3. Pass to cone 2
    4. Control return to center
    Continue...
    
    Control Surfaces:
    • Inside foot
    • Outside foot
    • Thigh
    • Chest (advanced)
    
    Target: Hit cone 8/10 times
    `
  },
  {
    id: 'control-beginner-4',
    name: 'Throw-In Control',
    position: 'defender',
    level: 'beginner',
    category: 'basic-ball-control',
    duration: '10-15 minutes',
    equipment: ['1 football', '2 cones'],
    description: 'Learning to control balls thrown from various heights.',
    instructions: [
      'Partner throws ball from 8 yards away',
      'Control with feet, thigh, or chest',
      'Bring ball to ground in one touch',
      'Pass back to partner immediately',
      'Receive 10 throws at chest height',
      'Receive 10 throws at thigh height'
    ],
    benefits: ['Develops aerial control', 'Improves body positioning', 'Builds confidence with high balls'],
    variations: ['Add movement before control', 'Include pressure from behind'],
    setup: `
    Partner ←─── 8 yards ───→ P
       T                    R
    
    T = Thrower
    R = Receiver  
    ⚽ = Ball trajectory (various heights)
    
    Heights:
    ⚽ ↗ Chest level
    ⚽ → Thigh level
    ⚽ ↘ Foot level
    `,
    execution: `
    Chest Control:
    • Lean back slightly
    • Cushion with chest
    • Let ball drop to feet
    
    Thigh Control:
    • Lift thigh to meet ball
    • Soft contact
    • Guide to feet
    
    Foot Control:
    • Get behind ball
    • Soft inside foot touch
    • Control forward
    
    Target: 8/10 clean controls
    `
  },
  {
    id: 'control-intermediate-1',
    name: 'First Touch Finishing',
    position: 'forward',
    level: 'intermediate',
    category: 'basic-ball-control',
    duration: '15-20 minutes',
    equipment: ['1 goal', '6 footballs', '4 cones'],
    description: 'Controlling passes and finishing in one fluid motion.',
    instructions: [
      'Set up 4 cone positions around penalty area',
      'Partner plays balls from each position',
      'Control and shoot in maximum 2 touches',
      'Vary the type of service (ground, air, pace)',
      'Complete 5 attempts from each cone',
      'Focus on first touch setting up shot'
    ],
    benefits: ['Improves finishing technique', 'Develops first touch under pressure', 'Builds goal-scoring instincts'],
    variations: ['Add goalkeeper', 'Reduce touches to one'],
    setup: `
                ┌─────────────┐
                │      G      │ ← Goal
                └─────────────┘
    
        🔴 ⚽           ⚽ 🔴
          ↘               ↙
    🔴 ⚽     ↘       ↙     ⚽ 🔴
        ↘       F       ↙
          ↘           ↙
            ↘   ↙
    
    F = Forward (receiving position)
    🔴 = Service positions
    ⚽ = Balls for service
    `,
    execution: `
    First Touch Options:
    1. Control across body
    2. Control forward
    3. Control backward
    4. Direct finish (1 touch)
    
    Service Types:
    • Ground pass
    • Driven ball
    • Lofted ball
    • Bouncing ball
    
    Success: 3/5 on target
    Elite: 4/5 goals
    `
  },
  {
    id: 'control-intermediate-2',
    name: 'Pressure Control',
    position: 'midfielder',
    level: 'intermediate',
    category: 'basic-ball-control',
    duration: '12-18 minutes',
    equipment: ['1 football', '4 cones', '2 bibs'],
    description: 'Controlling ball while under defensive pressure.',
    instructions: [
      'Set up 15x15 yard square',
      'Receiver in center, defender applying pressure',
      'Server plays ball from outside square',
      'Receiver must control and keep possession',
      'Defender can tackle after ball is played',
      'Complete 10 successful controls'
    ],
    benefits: ['Develops control under pressure', 'Improves body positioning', 'Builds game awareness'],
    variations: ['Add second defender', 'Reduce space'],
    setup: `
    🔴─────────────────🔴
    │                 │
    │        R        │ 15x15
    │      ↙ D        │ yards
    │                 │
    🔴─────────────────🔴
           ↑
           S ⚽
    
    S = Server (outside square)
    R = Receiver (center)
    D = Defender (applying pressure)
    `,
    execution: `
    Receiver Technique:
    • Check shoulder before ball arrives
    • Position body between ball and defender
    • Use first touch to create space
    • Protect ball with body
    
    Control Options:
    1. Touch away from pressure
    2. Turn and face defender
    3. Shield and hold
    4. Quick pass back
    
    Success: Maintain possession 3+ seconds
    `
  },
  {
    id: 'control-intermediate-3',
    name: 'Aerial Control Circuit',
    position: 'defender',
    level: 'intermediate',
    category: 'basic-ball-control',
    duration: '15-20 minutes',
    equipment: ['1 football', '6 cones'],
    description: 'Controlling balls from various aerial trajectories.',
    instructions: [
      'Set up 6 stations in circle, 8 yards from center',
      'Partner at each station throws different type of ball',
      'Station 1: High throw (head height)',
      'Station 2: Medium throw (chest height)',
      'Station 3: Low throw (thigh height)',
      'Control and pass back, move to next station',
      'Complete 2 full circuits'
    ],
    benefits: ['Develops aerial control skills', 'Improves body coordination', 'Builds confidence with high balls'],
    variations: ['Add movement before control', 'Include volleys'],
    setup: `
         S1 ⚽ (High)
           ↑
    S6 ⚽ ← P → ⚽ S2 (Medium)
           ↓
    S5 ⚽ ← → ⚽ S3 (Low)
           ↑
         S4 ⚽
    
    P = Player (center)
    S1-6 = Service stations
    8 yards from center to each station
    `,
    execution: `
    Station Techniques:
    
    S1 (High): Head or chest control
    S2 (Medium): Chest cushion
    S3 (Low): Thigh control
    S4 (Ground): Foot control
    S5 (Bouncing): Time the bounce
    S6 (Driven): Absorb pace
    
    Movement: Control → Pass → Move
    Target: 2 clean circuits
    `
  },
  {
    id: 'control-intermediate-4',
    name: 'Touch and Turn',
    position: 'midfielder',
    level: 'intermediate',
    category: 'basic-ball-control',
    duration: '10-15 minutes',
    equipment: ['1 football', '2 cones'],
    description: 'Controlling ball and turning in one movement.',
    instructions: [
      'Set up 2 cones 15 yards apart',
      'Partner plays ball from behind',
      'Control with first touch and turn to face partner',
      'Pass back and sprint to other cone',
      'Partner moves to opposite cone',
      'Practice different turning techniques'
    ],
    benefits: ['Develops turning skills', 'Improves first touch', 'Builds game-like movements'],
    variations: ['Add pressure from behind', 'Include shooting'],
    setup: `
    🔴 ←─── 15 yards ───→ 🔴
     A                    B
    
    P starts at cone A
    Partner at cone B plays ball
    P controls, turns, passes back
    Sprint to cone B, repeat
    
    ⚽ → P (control + turn) → ⚽
    `,
    execution: `
    Turning Techniques:
    
    1. Inside Hook:
    ⚽ ← (inside foot)
    ↻ (turn body)
    
    2. Outside Hook:
    ⚽ → (outside foot)
    ↻ (turn body)
    
    3. Cruyff Turn:
    ⚽ ← (behind standing leg)
    ↻ (quick turn)
    
    Key: One touch control + turn
    `
  },
  {
    id: 'control-semi-pro-1',
    name: 'Advanced Juggling Patterns',
    position: 'midfielder',
    level: 'semi-pro',
    category: 'basic-ball-control',
    duration: '15-20 minutes',
    equipment: ['1 football'],
    description: 'Complex juggling patterns using all body surfaces.',
    instructions: [
      'Master basic pattern: Right foot, left foot, right thigh, left thigh, head',
      'Complete pattern 5 times without dropping',
      'Add variations: around the world, neck stall',
      'Practice freestyle moves: rainbow, crossover',
      'Create personal juggling routine',
      'Perform routine for 60 seconds'
    ],
    benefits: ['Masters ball control', 'Develops creativity', 'Builds exceptional touch'],
    variations: ['Add movement while juggling', 'Include partner juggling'],
    setup: `
    Open space (10x10 yards minimum)
    
    P ⚽ ← Player with ball
    
    Basic Pattern Sequence:
    1. Right foot (inside)
    2. Left foot (inside)  
    3. Right thigh
    4. Left thigh
    5. Head
    Repeat...
    
    Advanced: Add shoulders, chest, heels
    `,
    execution: `
    Pattern Execution:
    RF → LF → RT → LT → H
    ↑                   ↓
    └─── Repeat cycle ───┘
    
    Advanced Moves:
    • Around the World (foot circles ball)
    • Neck Stall (balance on neck)
    • Rainbow (heel flick over head)
    • Crossover (behind leg)
    
    Target: 60-second routine
    No drops, smooth transitions
    `
  },
  {
    id: 'control-semi-pro-2',
    name: 'Volley Control Mastery',
    position: 'forward',
    level: 'semi-pro',
    category: 'basic-ball-control',
    duration: '18-22 minutes',
    equipment: ['1 football', '1 goal', '4 cones'],
    description: 'Controlling and finishing volleys from various angles.',
    instructions: [
      'Set up 4 service positions around penalty area',
      'Partner serves balls for volleys and half-volleys',
      'Control difficult balls and finish',
      'Practice side volleys, overhead kicks',
      'Include both feet and different body positions',
      'Complete 20 attempts with 60% accuracy'
    ],
    benefits: ['Masters volley technique', 'Improves aerial finishing', 'Develops advanced control'],
    variations: ['Add goalkeeper', 'Include moving targets'],
    setup: `
                ┌─────────────┐
                │      G      │ ← Goal
                └─────────────┘
    
        🔴 ⚽           ⚽ 🔴
          ↘               ↙
    🔴 ⚽     ↘   F   ↙     ⚽ 🔴
        ↘       ↑       ↙
          ↘     │     ↙
            ↘   │   ↙
    
    F = Forward (volley position)
    🔴 = Service positions
    Various ball trajectories for volleys
    `,
    execution: `
    Volley Types:
    
    1. Side Volley:
    • Plant standing leg
    • Strike across body
    • Keep head steady
    
    2. Half Volley:
    • Time the bounce
    • Strike just after bounce
    • Low, driven finish
    
    3. Overhead:
    • Arch back
    • Strike over head
    • Follow through down
    
    Success Rate: 12/20 on target
    `
  },
  {
    id: 'control-semi-pro-3',
    name: 'Tight Space Control',
    position: 'midfielder',
    level: 'semi-pro',
    category: 'basic-ball-control',
    duration: '15-18 minutes',
    equipment: ['1 football', '8 cones', '3 bibs'],
    description: 'Maintaining control in congested areas with multiple defenders.',
    instructions: [
      'Set up 12x12 yard square with 3 passive defenders',
      'Receive passes from outside and maintain possession',
      'Use all surfaces to control in tight space',
      'Keep ball for minimum 10 seconds per attempt',
      'Defenders gradually increase pressure',
      'Complete 8 successful possessions'
    ],
    benefits: ['Develops press resistance', 'Improves close control', 'Builds composure under pressure'],
    variations: ['Reduce space to 10x10', 'Add active tackling'],
    setup: `
    🔴─────────────────🔴
    │   D1       D2   │
    │                 │ 12x12
    │      P ⚽        │ yards
    │           D3    │
    🔴─────────────────🔴
           ↑
           S ⚽
    
    S = Server (outside)
    P = Player with ball
    D1,D2,D3 = Defenders (increasing pressure)
    `,
    execution: `
    Control Techniques:
    • Quick touches
    • Body shields
    • Change of direction
    • Use all surfaces
    • Protect with body
    
    Pressure Levels:
    Level 1: Passive presence
    Level 2: Light pressure
    Level 3: Active closing
    Level 4: Tackling allowed
    
    Target: 10-second possession
    `
  },
  {
    id: 'control-semi-pro-4',
    name: 'Dynamic Control Sequences',
    position: 'forward',
    level: 'semi-pro',
    category: 'basic-ball-control',
    duration: '20-25 minutes',
    equipment: ['2 footballs', '6 cones', '1 goal'],
    description: 'Controlling multiple balls in quick succession.',
    instructions: [
      'Set up 3 service stations around penalty area',
      'Receive ball from station 1, control and pass back',
      'Immediately receive from station 2, control and pass',
      'Receive from station 3, control and shoot',
      'Complete sequence in under 15 seconds',
      'Rest 30 seconds, repeat 6 times'
    ],
    benefits: ['Develops rapid control skills', 'Improves concentration', 'Builds match-like intensity'],
    variations: ['Reduce time limit', 'Add movement between controls'],
    setup: `
                ┌─────────────┐
                │      G      │ ← Goal
                └─────────────┘
    
    S1 ⚽ ←─── 8yds ───→ ⚽ S3
      ↘                 ↙
        ↘             ↙
          ↘    P    ↙
            ↘     ↙
              ↘ ↙
            S2 ⚽
    
    P = Player (center)
    S1,S2,S3 = Service stations
    Sequence: S1→S2→S3 (finish)
    `,
    execution: `
    Sequence Timing:
    0-5s: S1 → Control → Pass back
    5-10s: S2 → Control → Pass back  
    10-15s: S3 → Control → Shoot
    
    Control Requirements:
    • Maximum 2 touches
    • Clean control every time
    • Accurate return passes
    • Quality finish
    
    Target: Complete in <15 seconds
    Success: 5/6 sequences
    `
  },
  {
    id: 'control-academy-1',
    name: 'Elite Touch Development',
    position: 'midfielder',
    level: 'academy',
    category: 'basic-ball-control',
    duration: '25-30 minutes',
    equipment: ['2 footballs', '8 cones', '4 bibs'],
    description: 'Advanced ball control with multiple balls and complex patterns.',
    instructions: [
      'Set up 4-station circuit with different control challenges',
      'Station 1: Juggling while moving through cones',
      'Station 2: Control balls served from 3 angles simultaneously',
      'Station 3: Blind control (eyes closed on service)',
      'Station 4: Control under physical contact',
      'Spend 5 minutes per station',
      'Maintain 90% success rate'
    ],
    benefits: ['Develops elite touch', 'Improves spatial awareness', 'Builds exceptional control skills'],
    variations: ['Increase complexity', 'Add time pressure'],
    setup: `
    Station 1: Juggling + Movement
    🔴 ─ 🔴 ─ 🔴 ─ 🔴
    P ⚽ (juggle through cones)
    
    Station 2: Multi-angle Control
         S1
         ↓
    S3 → P ← S2
    
    Station 3: Blind Control
    S ⚽ → P (eyes closed)
    
    Station 4: Contact Control
    D → P ⚽ ← S (physical pressure)
    `,
    execution: `
    Station 1 Execution:
    • Juggle continuously
    • Weave through cones
    • No drops allowed
    
    Station 2 Execution:
    • Control from S1, pass back
    • Immediately control from S2
    • Control from S3, finish sequence
    
    Station 3 Execution:
    • Close eyes when ball is served
    • Use hearing and instinct
    • Clean first touch
    
    Station 4 Execution:
    • Defender applies shoulder pressure
    • Maintain control despite contact
    • Protect ball with body
    `
  },
  {
    id: 'control-academy-2',
    name: 'Match Pressure Control',
    position: 'midfielder',
    level: 'academy',
    category: 'basic-ball-control',
    duration: '20-25 minutes',
    equipment: ['1 football', '4 cones', '4 bibs'],
    description: 'Controlling ball under maximum defensive pressure.',
    instructions: [
      'Set up 15x15 yard area with 4 aggressive defenders',
      'Receive balls from coach outside area',
      'Must control and maintain possession for 8 seconds',
      'Defenders can tackle and apply physical pressure',
      'Use all control surfaces and techniques',
      'Complete 10 successful controls'
    ],
    benefits: ['Develops press resistance', 'Improves control under pressure', 'Builds mental toughness'],
    variations: ['Reduce space', 'Add passing targets'],
    setup: `
    🔴─────────────────🔴
    │ D1         D2   │
    │                 │ 15x15
    │    P ⚽     D3   │ yards
    │         D4      │
    🔴─────────────────🔴
           ↑
         Coach ⚽
    
    P = Player receiving
    D1-4 = Aggressive defenders
    Maximum pressure environment
    `,
    execution: `
    Survival Techniques:
    • Immediate body shield
    • Quick first touch away
    • Use all surfaces
    • Constant movement
    • Protect with arms/body
    
    Defender Instructions:
    • Maximum legal pressure
    • Force mistakes
    • No easy touches
    • Physical but fair
    
    Success Criteria:
    • 8-second possession
    • Clean first touch
    • No loss of control
    
    Target: 7/10 successful
    `
  },
  {
    id: 'control-pro-1',
    name: 'Professional Touch Standards',
    position: 'midfielder',
    level: 'pro',
    category: 'basic-ball-control',
    duration: '30-35 minutes',
    equipment: ['3 footballs', '12 cones', '6 bibs'],
    description: 'Elite-level ball control assessment and development.',
    instructions: [
      'Complete 6 different control tests',
      'Test 1: 100 juggles with pattern variations',
      'Test 2: Control 20 balls from various angles (95% success)',
      'Test 3: Maintain possession vs 4 defenders for 15 seconds',
      'Test 4: Control and finish 10 volleys (70% accuracy)',
      'Test 5: Blind control test (8/10 success)',
      'Test 6: Fatigue control (maintain standards when tired)'
    ],
    benefits: ['Establishes professional standards', 'Identifies weaknesses', 'Builds elite confidence'],
    variations: ['Increase standards', 'Add match-specific scenarios'],
    setup: `
    Test Station Layout:
    
    T1: Juggling Area (10x10)
    T2: Control Circuit (various angles)
    T3: Pressure Box (15x15)
    T4: Volley Zone (penalty area)
    T5: Blind Control (partner service)
    T6: Fatigue Protocol (after running)
    
    Professional Standards Required
    `,
    execution: `
    Professional Standards:
    
    T1: 100 juggles (no drops)
    • Include all surfaces
    • Pattern variations
    • Under 3 minutes
    
    T2: 19/20 clean controls
    • Various trajectories
    • Different surfaces
    • Game-like pace
    
    T3: 15-second possession
    • vs 4 active defenders
    • In 15x15 space
    • No loss of control
    
    T4: 7/10 volleys on target
    • Various angles
    • Both feet
    • Quality finishes
    
    T5: 8/10 blind controls
    • Eyes closed on service
    • Clean first touch
    • Immediate awareness
    
    T6: Maintain all standards
    • After 5-minute high intensity
    • No drop in quality
    • Mental toughness
    `
  },
  {
    id: 'control-pro-2',
    name: 'Elite Pressure Resistance',
    position: 'midfielder',
    level: 'pro',
    category: 'basic-ball-control',
    duration: '25-30 minutes',
    equipment: ['1 football', '4 cones', '6 bibs'],
    description: 'Maintaining perfect control under extreme defensive pressure.',
    instructions: [
      'Set up 12x12 yard box with 5 aggressive defenders',
      'Receive balls from multiple angles',
      'Must control and keep possession for 12 seconds',
      'Defenders rotate every 30 seconds to maintain intensity',
      'Use advanced control techniques only',
      'Complete 8/10 successful possessions'
    ],
    benefits: ['Develops elite press resistance', 'Improves control under maximum pressure', 'Builds professional mentality'],
    variations: ['Reduce space to 10x10', 'Add multiple balls'],
    setup: `
    🔴─────────────────🔴
    │D1    D2    D3   │
    │                 │ 12x12
    │   P ⚽      D4   │ yards
    │            D5   │
    🔴─────────────────🔴
           ↑
         Coach
    
    P = Professional player
    D1-5 = Elite-level pressure
    Maximum intensity environment
    `,
    execution: `
    Elite Control Techniques:
    • Instant body positioning
    • Perfect first touch
    • 360-degree awareness
    • Advanced shielding
    • Deceptive movements
    
    Pressure Standards:
    • 5 defenders maximum intensity
    • Physical but legal contact
    • Constant harassment
    • No easy moments
    
    Success Criteria:
    • 12-second possession
    • Perfect control throughout
    • No panic or rushed decisions
    • Maintain composure
    
    Professional Target: 8/10 success
    Elite Target: 9/10 success
    `
  },

  // SHOOTING DRILLS (20 drills)
  {
    id: 'shoot-beginner-1',
    name: 'Stationary Shooting',
    position: 'forward',
    level: 'beginner',
    category: 'shooting',
    duration: '10-15 minutes',
    equipment: ['1 goal', '10 footballs', '4 cones'],
    description: 'Learning basic shooting technique from stationary position.',
    instructions: [
      'Set up balls 18 yards from goal',
      'Focus on technique over power',
      'Plant standing foot beside ball',
      'Strike through center of ball',
      'Aim for corners of goal',
      'Complete 20 shots, 10 with each foot'
    ],
    benefits: ['Develops shooting technique', 'Improves accuracy', 'Builds confidence'],
    variations: ['Add goalkeeper', 'Change shooting angles'],
    setup: `
                ┌─────────────┐
                │      G      │ ← Goal
                └─────────────┘
    
        ⚽ ⚽ ⚽ ⚽ ⚽
        ←─ 18 yards ─→
              P
    
    P = Player shooting position
    ⚽ = Footballs set up for shooting
    Focus on corners of goal
    `,
    execution: `
    Shooting Technique:
    1. Approach ball at slight angle
    2. Plant standing foot beside ball
    3. Keep head up, pick target
    4. Strike through center with laces
    5. Follow through toward target
    
    Target Areas:
    ┌─────────────┐
    │ ✓       ✓   │ ← Top corners
    │             │
    │ ✓       ✓   │ ← Bottom corners
    └─────────────┘
    
    Success: 12/20 on target
    `
  },
  {
    id: 'shoot-beginner-2',
    name: 'Side Foot Placement',
    position: 'forward',
    level: 'beginner',
    category: 'shooting',
    duration: '8-12 minutes',
    equipment: ['1 goal', '8 footballs', '2 cones'],
    description: 'Learning accurate placement shots using inside foot.',
    instructions: [
      'Set up 2 cones as targets in goal corners',
      'Use inside foot for accuracy',
      'Focus on placement over power',
      'Aim to hit cones or get within 1 yard',
      'Shoot from 12 yards out',
      'Complete 16 shots, 8 to each corner'
    ],
    benefits: ['Improves shooting accuracy', 'Develops placement technique', 'Builds target awareness'],
    variations: ['Move cones to different positions', 'Add time pressure'],
    setup: `
                ┌─────────────┐
                │ 🔴       🔴 │ ← Target cones
                │             │
                │             │
                │             │
                └─────────────┘
    
              ⚽ ⚽ ⚽ ⚽
              ←─ 12 yards ─→
                    P
    
    P = Player position
    🔴 = Target cones in corners
    Use inside foot for accuracy
    `,
    execution: `
    Placement Technique:
    • Inside foot contact
    • Smooth, controlled swing
    • Keep shot low
    • Aim for corners
    • Follow through to target
    
    Target Priority:
    1. Hit cone = 3 points
    2. Within 1 yard = 2 points
    3. On target = 1 point
    4. Miss = 0 points
    
    Target Score: 24/48 points
    Focus: Accuracy over power
    `
  },
  {
    id: 'shoot-beginner-3',
    name: 'One-Touch Shooting',
    position: 'forward',
    level: 'beginner',
    category: 'shooting',
    duration: '12-15 minutes',
    equipment: ['1 goal', '8 footballs', '1 cone'],
    description: 'Learning to shoot first time without controlling ball.',
    instructions: [
      'Partner rolls ball from 5 yards away',
      'Shoot first time as ball approaches',
      'Focus on timing and balance',
      'Keep shots low and on target',
      'Start with slow rolls, increase pace',
      'Complete 15 attempts'
    ],
    benefits: ['Develops timing', 'Improves first-time shooting', 'Builds quick reactions'],
    variations: ['Change angle of service', 'Add movement before shot'],
    setup: `
                ┌─────────────┐
                │      G      │ ← Goal
                └─────────────┘
    
                      S
                      ↓ ⚽
                ←─ 5 yards ─→
                      P
    
    S = Server (rolling ball)
    P = Player (shooting first time)
    ⚽ = Ball path from server to shooter
    `,
    execution: `
    One-Touch Technique:
    1. Watch ball from server
    2. Position body behind ball path
    3. Time the approach
    4. Strike as ball arrives
    5. Keep shot low
    
    Timing Points:
    • Don't rush the shot
    • Let ball come to you
    • Strike through center
    • Maintain balance
    
    Success: 8/15 on target
    Focus: Timing over power
    `
  },
  {
    id: 'shoot-beginner-4',
    name: 'Shooting After Dribble',
    position: 'forward',
    level: 'beginner',
    category: 'shooting',
    duration: '15-18 minutes',
    equipment: ['1 goal', '6 footballs', '3 cones'],
    description: 'Combining simple dribbling moves with shooting.',
    instructions: [
      'Set up 3 cones leading to goal, 5 yards apart',
      'Dribble through cones using simple touches',
      'Shoot after passing final cone',
      'Focus on smooth transition from dribble to shot',
      'Use both feet for shooting',
      'Complete 12 attempts'
    ],
    benefits: ['Combines dribbling and shooting', 'Improves transition skills', 'Builds game-like movements'],
    variations: ['Add defender at final cone', 'Change dribbling pattern'],
    setup: `
                ┌─────────────┐
                │      G      │ ← Goal
                └─────────────┘
    
    🔴 ── 5yds ── 🔴 ── 5yds ── 🔴 ── 5yds ── Shoot
     1            2            3
    
    P starts with ball at cone 1
    Dribble through all cones
    Shoot after cone 3
    `,
    execution: `
    Sequence:
    1. Start dribbling at cone 1
    2. Simple touches through cones
    3. After cone 3, look up
    4. Take shooting touch
    5. Strike with laces
    
    Transition Key:
    • Last dribble touch sets up shot
    • Don't rush the finish
    • Pick your spot
    • Follow through
    
    Target: 7/12 on target
    `
  },
  {
    id: 'shoot-intermediate-1',
    name: 'Power Shooting',
    position: 'forward',
    level: 'intermediate',
    category: 'shooting',
    duration: '15-20 minutes',
    equipment: ['1 goal', '10 footballs', '1 goalkeeper'],
    description: 'Developing powerful shots while maintaining accuracy.',
    instructions: [
      'Set up shooting positions 20-25 yards from goal',
      'Focus on generating power through technique',
      'Use laces for maximum power',
      'Keep shots low and hard',
      'Aim for corners with power',
      'Complete 20 shots with goalkeeper'
    ],
    benefits: ['Develops shooting power', 'Improves long-range shooting', 'Builds goalkeeper-beating shots'],
    variations: ['Increase distance', 'Add movement before shot'],
    setup: `
                ┌─────────────┐
                │     GK      │ ← Goal with keeper
                └─────────────┘
    
        ⚽ ⚽ ⚽ ⚽ ⚽
        ←─ 20-25 yards ─→
              P
    
    P = Player shooting position
    GK = Goalkeeper
    Focus on power + accuracy
    `,
    execution: `
    Power Technique:
    1. Longer run-up (3-4 steps)
    2. Plant foot firmly beside ball
    3. Strike with laces
    4. Full follow-through
    5. Keep shot low
    
    Power Generation:
    • Use whole body
    • Drive through ball
    • Snap knee on contact
    • Follow through down
    
    vs Goalkeeper:
    • Pick corners
    • Low and hard
    • Give keeper no time
    
    Success: 12/20 on target
    Goals: 6/20 past keeper
    `
  },
  {
    id: 'shoot-intermediate-2',
    name: 'Shooting on the Turn',
    position: 'forward',
    level: 'intermediate',
    category: 'shooting',
    duration: '12-18 minutes',
    equipment: ['1 goal', '8 footballs', '2 cones'],
    description: 'Learning to shoot while turning to face goal.',
    instructions: [
      'Start with back to goal, 16 yards out',
      'Partner plays ball to feet',
      'Turn and shoot in one fluid motion',
      'Practice turning both left and right',
      'Focus on quick release after turn',
      'Complete 16 attempts, 8 each direction'
    ],
    benefits: ['Develops turning and shooting', 'Improves quick release', 'Builds game-like finishing'],
    variations: ['Add defender pressure', 'Change service type'],
    setup: `
                ┌─────────────┐
                │      G      │ ← Goal
                └─────────────┘
    
                ←─ 16 yards ─→
                      P ← (back to goal)
                      ↑
                      ⚽
                      S
    
    S = Server
    P = Player (back to goal)
    Turn and shoot sequence
    `,
    execution: `
    Turn and Shoot Sequence:
    1. Check shoulder before ball arrives
    2. Receive with back foot
    3. Turn using first touch
    4. Shoot with second touch
    5. Quick release
    
    Turning Options:
    Left Turn: ⚽ ← (outside right foot)
    Right Turn: ⚽ → (outside left foot)
    
    Key Points:
    • Quick turn
    • Immediate shot
    • Don't hesitate
    • Pick your spot
    
    Target: 10/16 on target
    `
  },
  {
    id: 'shoot-intermediate-3',
    name: 'Volley Shooting',
    position: 'forward',
    level: 'intermediate',
    category: 'shooting',
    duration: '18-22 minutes',
    equipment: ['1 goal', '10 footballs', '4 cones'],
    description: 'Learning to shoot balls out of the air.',
    instructions: [
      'Partner throws/crosses balls from different angles',
      'Practice side volleys and half-volleys',
      'Focus on timing and balance',
      'Keep volleys low and on target',
      'Use both feet for volleys',
      'Complete 20 volley attempts'
    ],
    benefits: ['Develops volley technique', 'Improves aerial finishing', 'Builds spectacular goals'],
    variations: ['Add goalkeeper', 'Include overhead kicks'],
    setup: `
                ┌─────────────┐
                │      G      │ ← Goal
                └─────────────┘
    
        S1 ⚽           ⚽ S2
          ↘               ↙
            ↘     F     ↙
              ↘       ↙
                ↘   ↙
                  S3
    
    F = Forward (volley position)
    S1,S2,S3 = Service positions
    Various ball trajectories
    `,
    execution: `
    Volley Technique:
    1. Watch ball from server
    2. Position body behind ball
    3. Time the strike
    4. Strike through center
    5. Keep shot low
    
    Types of Volleys:
    • Side Volley: Strike across body
    • Half Volley: Just after bounce
    • Drop Volley: As ball drops
    
    Balance Points:
    • Plant standing leg firmly
    • Keep head steady
    • Arms for balance
    
    Success: 12/20 on target
    `
  },
  {
    id: 'shoot-intermediate-4',
    name: 'Shooting Under Pressure',
    position: 'forward',
    level: 'intermediate',
    category: 'shooting',
    duration: '15-20 minutes',
    equipment: ['1 goal', '8 footballs', '2 bibs', '4 cones'],
    description: 'Learning to shoot quickly with defender pressure.',
    instructions: [
      'Set up 20x15 yard area in front of goal',
      'Receive ball with passive defender behind',
      'Must shoot within 3 seconds of receiving',
      'Defender gradually increases pressure',
      'Focus on quick shot preparation',
      'Complete 15 attempts'
    ],
    benefits: ['Develops quick shooting', 'Improves shooting under pressure', 'Builds composure'],
    variations: ['Reduce time limit', 'Add second defender'],
    setup: `
                ┌─────────────┐
                │      G      │ ← Goal
                └─────────────┘
    
    🔴─────────────────🔴
    │                 │
    │      F ⚽    D   │ 20x15
    │                 │ area
    🔴─────────────────🔴
           ↑
           S
    
    S = Server
    F = Forward
    D = Defender (pressure)
    3-second time limit
    `,
    execution: `
    Pressure Shooting:
    1. Receive ball quickly
    2. Take immediate shooting touch
    3. Shoot within 3 seconds
    4. Don't overthink
    5. Pick spot and shoot
    
    Pressure Levels:
    Level 1: Passive presence
    Level 2: Light pressure
    Level 3: Active closing
    Level 4: Tackling allowed
    
    Quick Release Keys:
    • First touch sets up shot
    • Don't take extra touches
    • Trust your technique
    
    Target: 9/15 on target
    `
  },
  {
    id: 'shoot-semi-pro-1',
    name: 'Clinical Finishing',
    position: 'forward',
    level: 'semi-pro',
    category: 'shooting',
    duration: '20-25 minutes',
    equipment: ['1 goal', '12 footballs', '1 goalkeeper', '6 cones'],
    description: 'Developing clinical finishing in various game scenarios.',
    instructions: [
      'Set up 6 different finishing scenarios',
      'Scenario 1: 1v1 with goalkeeper',
      'Scenario 2: Tight angle finish',
      'Scenario 3: Finish after cross',
      'Scenario 4: Rebound finish',
      'Scenario 5: Pressure finish',
      'Scenario 6: Long-range finish',
      'Complete each scenario 4 times'
    ],
    benefits: ['Develops match finishing', 'Improves decision-making', 'Builds clinical mentality'],
    variations: ['Add time pressure', 'Include multiple defenders'],
    setup: `
    Scenario Layout:
    
    S1: 1v1 (penalty spot)
    S2: Tight angle (6-yard line)
    S3: Cross finish (various positions)
    S4: Rebound (after initial save)
    S5: Pressure (defender closing)
    S6: Long range (25+ yards)
    
    Each scenario = game-like situation
    `,
    execution: `
    Scenario Execution:
    
    S1 (1v1): Round keeper or place
    S2 (Tight): Near post, low
    S3 (Cross): Time run, head/foot
    S4 (Rebound): React quickly
    S5 (Pressure): Quick release
    S6 (Long): Power + placement
    
    Clinical Standards:
    • 75% conversion rate
    • Right decision every time
    • Composed under pressure
    • Variety of finishes
    
    Success: 18/24 goals
    `
  },
  {
    id: 'shoot-semi-pro-2',
    name: 'Advanced Volley Techniques',
    position: 'forward',
    level: 'semi-pro',
    category: 'shooting',
    duration: '18-25 minutes',
    equipment: ['1 goal', '10 footballs', '1 goalkeeper', '4 cones'],
    description: 'Mastering advanced volley and overhead kick techniques.',
    instructions: [
      'Practice 4 types of advanced volleys',
      'Type 1: Bicycle/overhead kick',
      'Type 2: Side volley from cross',
      'Type 3: Diving volley',
      'Type 4: Acrobatic volley',
      'Focus on technique and safety',
      'Complete 20 attempts total'
    ],
    benefits: ['Masters advanced techniques', 'Develops spectacular finishing', 'Builds confidence with difficult shots'],
    variations: ['Add movement before volley', 'Include defensive pressure'],
    setup: `
                ┌─────────────┐
                │     GK      │ ← Goal + Keeper
                └─────────────┘
    
    Service Positions:
    S1 ⚽ (high cross)    ⚽ S2 (side service)
      ↘                     ↙
        ↘         F       ↙
          ↘             ↙
            ↘    ⚽    ↙
              S3 (low cross)
    
    F = Forward (various volley positions)
    `,
    execution: `
    Advanced Volley Types:
    
    1. Bicycle Kick:
    • Fall backward safely
    • Strike over head
    • Land on back/shoulders
    
    2. Side Volley:
    • Plant standing leg
    • Strike across body
    • Full follow-through
    
    3. Diving Volley:
    • Dive toward ball
    • Strike while airborne
    • Safe landing
    
    4. Acrobatic:
    • Creative positioning
    • Unusual body angles
    • Spectacular finish
    
    Safety First: Proper technique
    Success: 12/20 on target
    `
  },
  {
    id: 'shoot-semi-pro-3',
    name: 'Shooting Combinations',
    position: 'forward',
    level: 'semi-pro',
    category: 'shooting',
    duration: '22-28 minutes',
    equipment: ['1 goal', '15 footballs', '1 goalkeeper', '8 cones'],
    description: 'Combining multiple skills before shooting.',
    instructions: [
      'Set up 4-station shooting circuit',
      'Station 1: Dribble + fake shot + finish',
      'Station 2: Control + turn + shoot',
      'Station 3: 1-2 pass + finish',
      'Station 4: Cross + volley finish',
      'Complete each station 5 times',
      'Focus on smooth skill transitions'
    ],
    benefits: ['Combines multiple skills', 'Improves game-like finishing', 'Develops skill fluidity'],
    variations: ['Add time limits', 'Include live defenders'],
    setup: `
    Station 1: Dribble + Fake + Finish
    🔴 ── 🤖 ── ┌─G─┐
    
    Station 2: Control + Turn + Shoot  
    S → P ── ┌─G─┐
    
    Station 3: 1-2 Pass + Finish
    P → S → P ── ┌─G─┐
    
    Station 4: Cross + Volley
    S ⚽ ↗ P ── ┌─G─┐
    
    Complete circuit 5 times
    `,
    execution: `
    Station Execution:
    
    S1: Skill Combination
    • Dribble to mannequin
    • Fake shot (sell it)
    • Cut and finish
    
    S2: Control + Turn
    • Receive with back to goal
    • Turn in one touch
    • Shoot second touch
    
    S3: 1-2 Combination
    • Pass to server
    • Run for return
    • Finish first time
    
    S4: Cross + Volley
    • Time the cross
    • Position for volley
    • Clean strike
    
    Target: 15/20 goals
    `
  },
  {
    id: 'shoot-semi-pro-4',
    name: 'Finishing Under Fatigue',
    position: 'forward',
    level: 'semi-pro',
    category: 'shooting',
    duration: '20-25 minutes',
    equipment: ['1 goal', '10 footballs', '1 goalkeeper', 'stopwatch'],
    description: 'Maintaining shooting quality when physically tired.',
    instructions: [
      'Complete high-intensity running for 90 seconds',
      'Immediately attempt 5 different finishes',
      'Rest 60 seconds, repeat cycle',
      'Complete 4 cycles total',
      'Track shooting accuracy throughout',
      'Compare fresh vs fatigued performance'
    ],
    benefits: ['Develops late-game finishing', 'Improves mental toughness', 'Builds match fitness'],
    variations: ['Increase fatigue protocols', 'Add decision-making pressure'],
    setup: `
    Fatigue Protocol:
    90s High Intensity → 5 Finishes → 60s Rest
    
                ┌─────────────┐
                │     GK      │ ← Goal + Keeper
                └─────────────┘
    
    Finish Types:
    1. 1v1 with keeper
    2. Side foot placement
    3. Power shot
    4. Volley finish
    5. Pressure finish
    
    Track accuracy: Fresh vs Tired
    `,
    execution: `
    Cycle Structure:
    
    Cycle 1: 90s run → 5 shots (60s rest)
    Cycle 2: 90s run → 5 shots (45s rest)
    Cycle 3: 90s run → 5 shots (30s rest)
    Cycle 4: 90s run → 5 shots (no rest)
    
    Fatigue Running:
    • Sprint intervals
    • Direction changes
    • High intensity
    
    Shooting Standards:
    • Maintain technique
    • Don't rush shots
    • Pick your spots
    • Stay composed
    
    Target: 70% accuracy maintained
    `
  },
  {
    id: 'shoot-academy-1',
    name: 'Elite Finishing Mastery',
    position: 'forward',
    level: 'academy',
    category: 'shooting',
    duration: '25-30 minutes',
    equipment: ['1 goal', '20 footballs', '1 goalkeeper', '10 cones'],
    description: 'Advanced finishing techniques for academy-level players.',
    instructions: [
      'Complete 8 different elite finishing scenarios',
      'Each scenario tests different finishing skills',
      'Must achieve 80% success rate to pass',
      'Include weak foot finishing requirements',
      'Add goalkeeper and defensive pressure',
      'Time limits on each finish'
    ],
    benefits: ['Develops elite finishing', 'Improves weak foot', 'Builds pressure finishing'],
    variations: ['Increase success rate requirements', 'Add multiple defenders'],
    setup: `
    Elite Finishing Test:
    
    T1: 1v1 Finish (5 attempts)
    T2: Tight Angle (5 attempts)
    T3: Volley Finish (5 attempts)
    T4: Weak Foot (5 attempts)
    T5: Pressure Finish (5 attempts)
    T6: Long Range (5 attempts)
    T7: Rebound Finish (5 attempts)
    T8: Acrobatic Finish (5 attempts)
    
    Academy Standard: 32/40 goals
    `,
    execution: `
    Test Standards:
    
    T1: Beat keeper 4/5 times
    T2: Score from tight angle 4/5
    T3: Clean volley finish 4/5
    T4: Weak foot goals 3/5
    T5: Score under pressure 4/5
    T6: Long range accuracy 3/5
    T7: React to rebounds 4/5
    T8: Spectacular finish 3/5
    
    Time Limits:
    • 1v1: 4 seconds max
    • Pressure: 2 seconds max
    • Rebound: 1 second reaction
    
    Academy Pass: 32/40 goals
    Elite Pass: 36/40 goals
    `
  },
  {
    id: 'shoot-academy-2',
    name: 'Match Simulation Finishing',
    position: 'forward',
    level: 'academy',
    category: 'shooting',
    duration: '30-35 minutes',
    equipment: ['1 goal', '15 footballs', '1 goalkeeper', '6 bibs'],
    description: 'Game-realistic finishing scenarios with full opposition.',
    instructions: [
      'Set up match-like scenarios with defenders',
      'Include fatigue through continuous play',
      'Vary service types and angles',
      'Add time pressure and decision-making',
      'Track conversion rate over 30 attempts',
      'Include celebration and mental aspects'
    ],
    benefits: ['Replicates match conditions', 'Develops game mentality', 'Builds elite standards'],
    variations: ['Add crowd noise', 'Include penalty pressure'],
    setup: `
    Match Simulation Setup:
    
    ┌─────────────────────────┐
    │           GK            │ ← Goal + Keeper
    └─────────────────────────┘
    
    D1    D2    D3 ← Defenders
      ↘    ↓    ↙
        ↘  ↓  ↙
          F ← Forward
          ↑
        Various service points
    
    Game-like pressure and fatigue
    30 finishing opportunities
    `,
    execution: `
    Match Scenarios:
    
    1. Through ball finish
    2. Cross and finish
    3. Cutback finish
    4. Rebound opportunity
    5. 1v1 breakaway
    6. Pressure finish
    7. Set piece finish
    8. Counter-attack finish
    
    Match Conditions:
    • Continuous play (no breaks)
    • Physical challenges allowed
    • Goalkeeper at full intensity
    • Defenders closing quickly
    
    Academy Standards:
    • 20/30 on target (67%)
    • 15/30 goals (50%)
    • Maintain quality under fatigue
    • Show mental toughness
    `
  },
  {
    id: 'shoot-pro-1',
    name: 'Professional Finishing Standards',
    position: 'forward',
    level: 'pro',
    category: 'shooting',
    duration: '30-40 minutes',
    equipment: ['1 goal', '25 footballs', '1 goalkeeper', '8 bibs'],
    description: 'Elite professional finishing assessment and training.',
    instructions: [
      'Complete comprehensive finishing assessment',
      '10 different finishing scenarios',
      'Must meet professional conversion rates',
      'Include pressure, fatigue, and decision-making',
      'Track statistics and analyze performance',
      'Video analysis of technique'
    ],
    benefits: ['Establishes pro standards', 'Identifies areas for improvement', 'Builds elite mentality'],
    variations: ['Increase difficulty', 'Add match pressure'],
    setup: `
    Professional Assessment:
    
    10 Finishing Tests:
    T1: 1v1 Mastery (10 attempts)
    T2: Tight Angle Expert (10 attempts)
    T3: Volley Specialist (10 attempts)
    T4: Weak Foot Pro (10 attempts)
    T5: Pressure Elite (10 attempts)
    T6: Long Range Power (10 attempts)
    T7: Rebound King (10 attempts)
    T8: Acrobatic Master (10 attempts)
    T9: Fatigue Test (10 attempts)
    T10: Clutch Finish (10 attempts)
    
    Professional Standard: 70/100 goals
    `,
    execution: `
    Professional Standards:
    
    T1: 8/10 (Beat keeper consistently)
    T2: 7/10 (Master tight angles)
    T3: 7/10 (Clean volleys)
    T4: 6/10 (Weak foot proficiency)
    T5: 8/10 (Thrive under pressure)
    T6: 5/10 (Long range threat)
    T7: 9/10 (React to rebounds)
    T8: 6/10 (Spectacular ability)
    T9: 7/10 (Maintain when tired)
    T10: 7/10 (Clutch moments)
    
    Analysis Points:
    • Shot selection
    • Technique consistency
    • Mental approach
    • Physical condition
    • Decision-making speed
    
    Pro Pass: 70/100 goals
    Elite Pro: 80/100 goals
    `
  },
  {
    id: 'shoot-pro-2',
    name: 'Elite Match Finishing',
    position: 'forward',
    level: 'pro',
    category: 'shooting',
    duration: '35-45 minutes',
    equipment: ['1 goal', '20 footballs', '1 goalkeeper', '10 bibs'],
    description: 'Ultimate finishing test under maximum match pressure.',
    instructions: [
      'Simulate high-pressure match situations',
      'Include crowd noise and time pressure',
      'Add physical challenges and fatigue',
      'Test mental toughness and composure',
      'Require 75% conversion rate',
      'Include penalty shootout pressure'
    ],
    benefits: ['Tests elite mentality', 'Develops clutch finishing', 'Builds championship mindset'],
    variations: ['Add injury simulation', 'Include media pressure'],
    setup: `
    Elite Match Pressure:
    
    ┌─────────────────────────┐
    │          GK             │ ← Elite Goalkeeper
    └─────────────────────────┘
    
    D1  D2  D3  D4 ← Elite Defenders
      ↘  ↓   ↓  ↙
        ↘ ↓ ↓ ↙
          F ← Pro Forward
    
    Maximum pressure environment:
    • Crowd noise
    • Time pressure  
    • Physical challenges
    • Mental pressure
    • Fatigue protocols
    `,
    execution: `
    Elite Pressure Scenarios:
    
    1. Championship Final Goal
    2. Penalty Under Pressure
    3. Last-Minute Winner
    4. Derby Match Finish
    5. European Cup Final
    6. World Cup Moment
    7. Comeback Goal
    8. Record-Breaking Goal
    
    Pressure Elements:
    • Crowd noise (speakers)
    • Time countdown
    • Physical fatigue
    • Mental pressure
    • Consequence awareness
    
    Elite Standards:
    • 15/20 goals (75%)
    • Maintain composure
    • Show leadership
    • Clutch mentality
    • Championship mindset
    
    This separates good from great
    `
  },

  // BASIC PASSING DRILLS (20 drills)
  {
    id: 'pass-beginner-1',
    name: 'Partner Passing',
    position: 'midfielder',
    level: 'beginner',
    category: 'basic-passing',
    duration: '10-15 minutes',
    equipment: ['1 football', '2 cones'],
    description: 'Basic passing technique with a partner.',
    instructions: [
      'Stand 10 yards apart with partner',
      'Pass using inside of foot only',
      'Focus on accuracy to partner\'s feet',
      'Use both feet equally',
      'Complete 20 passes with each foot',
      'Gradually increase distance to 15 yards'
    ],
    benefits: ['Develops basic passing technique', 'Improves accuracy', 'Builds passing confidence'],
    variations: ['Increase distance', 'Add movement after pass'],
    setup: `
    P1 ←─── 10 yards ───→ P2
    ⚽                    
    
    P1, P2 = Partners
    ⚽ = Ball passed between players
    
    Progression:
    10 yards → 15 yards → 20 yards
    Focus on accuracy over power
    `,
    execution: `
    Passing Technique:
    1. Plant standing foot beside ball
    2. Use inside of foot
    3. Strike through center of ball
    4. Follow through to target
    5. Keep pass on ground
    
    Target Points:
    • Pass to partner's feet
    • Consistent weight
    • Both feet equally
    • Smooth rhythm
    
    Success: 16/20 accurate passes
    Focus: Technique over speed
    `
  },
  {
    id: 'pass-beginner-2',
    name: 'Gate Passing',
    position: 'defender',
    level: 'beginner',
    category: 'basic-passing',
    duration: '12-15 minutes',
    equipment: ['1 football', '8 cones'],
    description: 'Passing through cone gates to improve accuracy.',
    instructions: [
      'Set up 4 gates (2 cones each) 2 yards wide',
      'Position gates at different distances and angles',
      'Pass ball through gates to partner',
      'Partner passes back through different gate',
      'Score 1 point for each successful gate pass',
      'Complete 20 attempts'
    ],
    benefits: ['Improves passing accuracy', 'Develops target awareness', 'Builds precision'],
    variations: ['Make gates smaller', 'Add time pressure'],
    setup: `
    🔴─🔴 G1 (10yds)    🔴─🔴 G2 (15yds)
      ↑                   ↑
      │                   │
      P1 ⚽             ⚽ P2
      │                   │
      ↓                   ↓
    🔴─🔴 G3 (12yds)    🔴─🔴 G4 (18yds)
    
    P1, P2 = Players
    G1-4 = Gates (2 yards wide)
    Pass through gates to score points
    `,
    execution: `
    Gate Passing Rules:
    • Ball must go through gate
    • Partner must receive cleanly
    • Use different gates each time
    • Both feet allowed
    
    Scoring:
    • Through gate = 1 point
    • Clean receive = 1 point
    • Maximum 2 points per pass
    
    Target Score: 30/40 points
    Focus: Accuracy and weight
    `
  },
  {
    id: 'pass-beginner-3',
    name: 'Triangle Passing',
    position: 'midfielder',
    level: 'beginner',
    category: 'basic-passing',
    duration: '8-12 minutes',
    equipment: ['1 football', '3 cones'],
    description: 'Three-player passing in triangle formation.',
    instructions: [
      'Set up triangle with 8-yard sides',
      'One player at each corner',
      'Pass clockwise around triangle',
      'Focus on first-time passing',
      'Complete 20 passes clockwise',
      'Complete 20 passes counter-clockwise'
    ],
    benefits: ['Develops passing rhythm', 'Improves first-time passing', 'Builds team coordination'],
    variations: ['Increase pace', 'Add second ball'],
    setup: `
         P1
        ⚽ ↗
       ↙   ↘
      ↙     ↘ 8yds
     ↙       ↘
    P3 ←─────→ P2
        8yds
    
    P1, P2, P3 = Players at triangle points
    ⚽ = Ball movement (clockwise)
    Equal distances between players
    `,
    execution: `
    Triangle Passing Pattern:
    P1 → P2 → P3 → P1 (clockwise)
    P1 → P3 → P2 → P1 (counter-clockwise)
    
    Technique Focus:
    • First-time passing
    • Accurate weight
    • Quick decision-making
    • Constant movement
    
    Rhythm: Pass-Move-Receive
    Target: 18/20 successful passes
    `
  },
  {
    id: 'pass-beginner-4',
    name: 'Wall Pass Practice',
    position: 'midfielder',
    level: 'beginner',
    category: 'basic-passing',
    duration: '10-15 minutes',
    equipment: ['1 football', 'wall or rebounder', '2 cones'],
    description: 'Using wall to practice passing weight and accuracy.',
    instructions: [
      'Stand 8 yards from wall',
      'Pass ball against wall with consistent weight',
      'Control return pass cleanly',
      'Vary passing power to control return',
      'Practice with both feet',
      'Complete 30 wall passes'
    ],
    benefits: ['Develops passing weight', 'Improves first touch', 'Builds passing rhythm'],
    variations: ['Change distance from wall', 'Add movement'],
    setup: `
    ████████████ ← Wall
    
         ↑ ⚽ ↓
         8 yards
           P
    
    P = Player position
    ⚽ = Ball path to/from wall
    Consistent weight and rhythm
    `,
    execution: `
    Wall Passing Technique:
    1. Pass with inside foot
    2. Consistent weight
    3. Aim for same spot on wall
    4. Control return cleanly
    5. Immediate next pass
    
    Weight Control:
    • Soft pass = slow return
    • Firm pass = quick return
    • Learn to vary weight
    
    Success: 25/30 clean sequences
    Rhythm: Pass-Control-Pass
    `
  },
  {
    id: 'pass-intermediate-1',
    name: 'Long Range Passing',
    position: 'defender',
    level: 'intermediate',
    category: 'basic-passing',
    duration: '15-20 minutes',
    equipment: ['1 football', '4 cones'],
    description: 'Developing accurate long-distance passing.',
    instructions: [
      'Set up targets 25-35 yards away',
      'Practice driven passes with laces',
      'Focus on accuracy over power',
      'Use proper technique for distance',
      'Include both ground and lofted passes',
      'Complete 20 long passes'
    ],
    benefits: ['Develops long passing range', 'Improves passing power', 'Builds distribution skills'],
    variations: ['Add movement targets', 'Include crossfield passes'],
    setup: `
    P ⚽ ←─── 25-35 yards ───→ 🔴 T1
                               
                              🔴 T2
                               
                              🔴 T3
    
    P = Player with ball
    T1-3 = Target areas
    Various distances and angles
    `,
    execution: `
    Long Passing Technique:
    1. Longer run-up (2-3 steps)
    2. Plant foot beside ball
    3. Strike with laces
    4. Follow through high
    5. Keep head up for accuracy
    
    Pass Types:
    • Driven (low, fast)
    • Lofted (high, soft)
    • Crossfield (diagonal)
    
    Target Accuracy:
    25 yards: 8/10 hits
    30 yards: 7/10 hits
    35 yards: 6/10 hits
    `
  },
  {
    id: 'pass-intermediate-2',
    name: 'Passing Under Pressure',
    position: 'midfielder',
    level: 'intermediate',
    category: 'basic-passing',
    duration: '12-18 minutes',
    equipment: ['1 football', '4 cones', '2 bibs'],
    description: 'Maintaining passing accuracy with defensive pressure.',
    instructions: [
      'Set up 15x15 yard square',
      'Two passers, one defender',
      'Passers must complete 10 passes',
      'Defender applies passive then active pressure',
      'Focus on quick passing decisions',
      'Rotate roles every attempt'
    ],
    benefits: ['Develops passing under pressure', 'Improves decision-making speed', 'Builds composure'],
    variations: ['Add second defender', 'Reduce space'],
    setup: `
    🔴─────────────────🔴
    │                 │
    │   P1 ⚽      D   │ 15x15
    │                 │ yards
    │         P2      │
    🔴─────────────────🔴
    
    P1, P2 = Passers
    D = Defender (pressure)
    Target: 10 consecutive passes
    `,
    execution: `
    Pressure Passing:
    1. Quick decision-making
    2. Pass before pressure arrives
    3. Use body to shield
    4. Vary passing angles
    5. Communicate with partner
    
    Pressure Levels:
    Level 1: Passive presence
    Level 2: Light closing
    Level 3: Active pressure
    Level 4: Tackling allowed
    
    Success: 8/10 pass sequences
    Focus: Speed of thought
    `
  },
  {
    id: 'pass-intermediate-3',
    name: 'Through Ball Practice',
    position: 'midfielder',
    level: 'intermediate',
    category: 'basic-passing',
    duration: '15-20 minutes',
    equipment: ['1 football', '6 cones', '2 bibs'],
    description: 'Learning to play penetrating through balls.',
    instructions: [
      'Set up defensive line with cones',
      'Passer behind line, runner in front',
      'Practice timing of through balls',
      'Runner makes runs behind defense',
      'Focus on weight and timing',
      'Complete 15 through ball attempts'
    ],
    benefits: ['Develops through ball technique', 'Improves timing', 'Builds attacking vision'],
    variations: ['Add defenders', 'Include finishing'],
    setup: `
    Runner → → → ┌─G─┐
                 │   │
                 └───┘
    
    🔴 ── 🔴 ── 🔴 ── 🔴 ← Defensive line
    
              P ⚽ ← Passer
    
    Runner times run behind defense
    Passer plays ball into space
    `,
    execution: `
    Through Ball Technique:
    1. Read runner's movement
    2. Time the pass perfectly
    3. Weight ball into space
    4. Use inside or outside foot
    5. Pass ahead of runner
    
    Timing Key:
    • Runner starts run
    • Passer releases ball
    • Ball arrives as runner breaks line
    
    Success Criteria:
    • Runner receives in stride
    • Behind defensive line
    • Good weight on pass
    
    Target: 10/15 successful
    `
  },
  {
    id: 'pass-intermediate-4',
    name: 'Switch Play Passing',
    position: 'defender',
    level: 'intermediate',
    category: 'basic-passing',
    duration: '18-22 minutes',
    equipment: ['1 football', '8 cones'],
    description: 'Learning to switch play with long diagonal passes.',
    instructions: [
      'Set up full-width field (40 yards)',
      'Practice switching from left to right',
      'Focus on accuracy to opposite flank',
      'Include both ground and aerial switches',
      'Target specific zones for receivers',
      'Complete 20 switch passes'
    ],
    benefits: ['Develops switching ability', 'Improves field vision', 'Builds distribution range'],
    variations: ['Add pressure', 'Include movement'],
    setup: `
    🔴 T1 ←──── 40 yards ────→ T2 🔴
    │                           │
    │                           │
    │                           │
    │         P ⚽               │
    │                           │
    │                           │
    🔴 T3 ←──── 40 yards ────→ T4 🔴
    
    P = Passer (center)
    T1-4 = Target zones
    Switch play to opposite flanks
    `,
    execution: `
    Switch Pass Technique:
    1. Look up to identify target
    2. Use laces for power
    3. Strike across body
    4. Follow through high
    5. Aim for target zone
    
    Switch Types:
    • Ground switch (driven)
    • Aerial switch (lofted)
    • Diagonal switch (angled)
    
    Target Zones:
    T1-T4 accuracy: 15/20 hits
    Focus: Change point of attack
    `
  },
  {
    id: 'pass-semi-pro-1',
    name: 'Advanced Passing Combinations',
    position: 'midfielder',
    level: 'semi-pro',
    category: 'basic-passing',
    duration: '20-25 minutes',
    equipment: ['2 footballs', '8 cones', '4 bibs'],
    description: 'Complex passing patterns with multiple players.',
    instructions: [
      'Set up 4-player passing combinations',
      'Pattern 1: Give and go sequences',
      'Pattern 2: Overlapping passes',
      'Pattern 3: Third man running',
      'Pattern 4: Quick combination play',
      'Execute each pattern 10 times',
      'Focus on timing and movement'
    ],
    benefits: ['Develops combination play', 'Improves passing timing', 'Builds team coordination'],
    variations: ['Add defenders', 'Increase tempo'],
    setup: `
    Pattern Examples:
    
    Give & Go:
    P1 → P2 → P1 (return)
    
    Overlap:
    P1 → P2, P3 overlaps
    
    Third Man:
    P1 → P2 → P3 (through)
    
    Quick Combo:
    P1 → P2 → P3 → P4
    
    4 players, various patterns
    `,
    execution: `
    Combination Execution:
    
    Pattern 1: Give & Go
    • P1 passes to P2
    • P1 runs forward
    • P2 returns pass
    • Timing crucial
    
    Pattern 2: Overlap
    • P1 passes to P2
    • P3 overlaps P2
    • P2 passes to P3
    • Creates overload
    
    Pattern 3: Third Man
    • P1 passes to P2
    • P2 lays off to P3
    • P3 plays through ball
    • Eliminates defender
    
    Success: 8/10 clean patterns
    `
  },
  {
    id: 'pass-semi-pro-2',
    name: 'Passing in Tight Spaces',
    position: 'midfielder',
    level: 'semi-pro',
    category: 'basic-passing',
    duration: '15-20 minutes',
    equipment: ['1 football', '8 cones', '4 bibs'],
    description: 'Maintaining passing accuracy in congested areas.',
    instructions: [
      'Set up 12x12 yard box with 4 defenders',
      'Two passers must complete 15 passes',
      'Defenders apply maximum pressure',
      'Use quick, short passes only',
      'Focus on first-time passing',
      'Complete 5 successful sequences'
    ],
    benefits: ['Develops close passing skills', 'Improves press resistance', 'Builds quick thinking'],
    variations: ['Reduce space', 'Add more defenders'],
    setup: `
    🔴─────────────────🔴
    │ D1         D2   │
    │                 │ 12x12
    │   P1 ⚽     D3   │ yards
    │         P2  D4  │
    🔴─────────────────🔴
    
    P1, P2 = Passers
    D1-4 = Defenders (max pressure)
    Target: 15 consecutive passes
    `,
    execution: `
    Tight Space Passing:
    • Quick, short passes
    • First-time when possible
    • Use all surfaces
    • Constant movement
    • Protect ball with body
    
    Defender Pressure:
    • Close down quickly
    • Force errors
    • Physical but legal
    • No easy passes
    
    Success Criteria:
    • 15 consecutive passes
    • No loss of possession
    • Quick decision-making
    
    Target: 4/5 sequences
    `
  },
  {
    id: 'pass-semi-pro-3',
    name: 'Weighted Passing Mastery',
    position: 'midfielder',
    level: 'semi-pro',
    category: 'basic-passing',
    duration: '18-22 minutes',
    equipment: ['1 football', '10 cones'],
    description: 'Perfecting pass weight for different situations.',
    instructions: [
      'Set up 5 different passing scenarios',
      'Scenario 1: Soft pass to feet',
      'Scenario 2: Firm pass through gap',
      'Scenario 3: Weighted through ball',
      'Scenario 4: Long switch pass',
      'Scenario 5: Delicate chip pass',
      'Master weight for each situation'
    ],
    benefits: ['Perfects passing weight', 'Develops touch sensitivity', 'Improves passing variety'],
    variations: ['Add movement', 'Include pressure'],
    setup: `
    Scenario Layout:
    
    S1: Soft to feet (10yds)
    P → 🔴 (stationary target)
    
    S2: Firm through gap
    P → 🔴─🔴 (2yd gap)
    
    S3: Weighted through
    P → Runner (moving target)
    
    S4: Long switch (30yds)
    P → 🔴 (distant target)
    
    S5: Delicate chip
    P ↗ 🔴 (over obstacle)
    `,
    execution: `
    Weight Mastery:
    
    S1: Soft Touch
    • Gentle inside foot
    • Ball arrives slowly
    • Easy to control
    
    S2: Firm Pass
    • Driven through gap
    • Quick arrival
    • Beats closing defender
    
    S3: Weighted Through
    • Perfect timing
    • Ball meets runner
    • In stride reception
    
    S4: Long Switch
    • Power with accuracy
    • Reaches target zone
    • Changes point of attack
    
    S5: Delicate Chip
    • Soft lofted pass
    • Over obstacle
    • Drops softly
    
    Master all 5 weights
    `
  },
  {
    id: 'pass-semi-pro-4',
    name: 'Vision and Passing',
    position: 'midfielder',
    level: 'semi-pro',
    category: 'basic-passing',
    duration: '20-25 minutes',
    equipment: ['2 footballs', '12 cones', '6 bibs'],
    description: 'Developing field vision and passing decision-making.',
    instructions: [
      'Set up multiple passing options around field',
      'Passer must scan and choose best option',
      'Include decoy runners and real targets',
      'Add time pressure for decisions',
      'Vary the number of options available',
      'Complete 20 passing decisions'
    ],
    benefits: ['Develops field vision', 'Improves decision-making', 'Builds game intelligence'],
    variations: ['Add more options', 'Include defensive pressure'],
    setup: `
    Field Vision Setup:
    
         T1 🔴    T2 🔴
           ↑        ↑
    T4 🔴 ← P ⚽ → 🔴 T3
           ↓        ↓
         T5 🔴    T6 🔴
    
    P = Passer (center)
    T1-6 = Target options
    Some targets moving, some static
    Choose best option quickly
    `,
    execution: `
    Vision Development:
    
    Pre-Pass Scan:
    1. Look up before receiving
    2. Identify all options
    3. Note defender positions
    4. Choose best target
    5. Execute quickly
    
    Decision Factors:
    • Open target
    • Best angle
    • Least pressure
    • Forward progress
    • Team advantage
    
    Time Limit: 3 seconds max
    Success: 16/20 good decisions
    Focus: See the whole field
    `
  },
  {
    id: 'pass-academy-1',
    name: 'Elite Passing Precision',
    position: 'midfielder',
    level: 'academy',
    category: 'basic-passing',
    duration: '25-30 minutes',
    equipment: ['2 footballs', '16 cones', '8 bibs'],
    description: 'Academy-level passing accuracy and technique standards.',
    instructions: [
      'Complete 6 different passing tests',
      'Test 1: Short passing accuracy (95% success)',
      'Test 2: Long passing precision (85% success)',
      'Test 3: Through ball timing (80% success)',
      'Test 4: Passing under pressure (90% success)',
      'Test 5: Weak foot passing (80% success)',
      'Test 6: Vision and decision test (85% success)'
    ],
    benefits: ['Establishes academy standards', 'Develops elite precision', 'Builds passing mastery'],
    variations: ['Increase success rates', 'Add match pressure'],
    setup: `
    Academy Passing Tests:
    
    T1: Short Accuracy (20 attempts)
    🔴 ← 10yds → P → 10yds → 🔴
    
    T2: Long Precision (20 attempts)
    🔴 ← 30yds → P → 30yds → 🔴
    
    T3: Through Ball (20 attempts)
    Runner → P → Through ball
    
    T4: Under Pressure (20 attempts)
    P vs Defender pressure
    
    T5: Weak Foot (20 attempts)
    Non-dominant foot only
    
    T6: Vision Test (20 attempts)
    Multiple options, choose best
    `,
    execution: `
    Academy Standards:
    
    T1: 19/20 accurate (95%)
    • Perfect weight
    • Hit target every time
    • Both feet
    
    T2: 17/20 accurate (85%)
    • Long range precision
    • Consistent technique
    • Power with accuracy
    
    T3: 16/20 successful (80%)
    • Perfect timing
    • Weight into space
    • Runner receives in stride
    
    T4: 18/20 under pressure (90%)
    • Maintain accuracy
    • Quick decisions
    • Composure
    
    T5: 16/20 weak foot (80%)
    • Non-dominant proficiency
    • Same standards
    • Confidence
    
    T6: 17/20 decisions (85%)
    • Best option chosen
    • Quick recognition
    • Game intelligence
    
    Academy Pass: 103/120 total
    `
  },
  {
    id: 'pass-academy-2',
    name: 'Advanced Passing Patterns',
    position: 'midfielder',
    level: 'academy',
    category: 'basic-passing',
    duration: '30-35 minutes',
    equipment: ['3 footballs', '12 cones', '8 bibs'],
    description: 'Complex passing patterns and team coordination.',
    instructions: [
      'Execute 8 different passing patterns',
      'Each pattern involves 4-6 players',
      'Include movement, timing, and precision',
      'Build up from simple to complex',
      'Add defensive pressure gradually',
      'Master each pattern before progressing'
    ],
    benefits: ['Develops team passing', 'Improves coordination', 'Builds pattern recognition'],
    variations: ['Add more players', 'Include finishing'],
    setup: `
    Advanced Pattern Examples:
    
    Pattern 1: Tiki-Taka
    P1 → P2 → P3 → P1 (quick)
    
    Pattern 2: Triangulation
    P1 → P2 → P3 → P4 (support)
    
    Pattern 3: Overload
    P1,P2,P3 vs P4 (3v1)
    
    Pattern 4: Switch Play
    Left → Center → Right
    
    8 patterns total, increasing complexity
    `,
    execution: `
    Pattern Execution:
    
    Pattern 1: Tiki-Taka
    • 1-2 touch maximum
    • Constant movement
    • Quick tempo
    • 20 passes minimum
    
    Pattern 2: Triangulation
    • Create triangles
    • Support angles
    • Pass and move
    • Maintain possession
    
    Pattern 3: Overload
    • Numerical advantage
    • Quick passing
    • Tire defender
    • Create space
    
    Pattern 4: Switch Play
    • Change point of attack
    • Long diagonal passes
    • Stretch defense
    • Create width
    
    Master all 8 patterns
    Academy standard: Flawless execution
    `
  },
  {
    id: 'pass-pro-1',
    name: 'Professional Passing Standards',
    position: 'midfielder',
    level: 'pro',
    category: 'basic-passing',
    duration: '35-40 minutes',
    equipment: ['3 footballs', '20 cones', '10 bibs'],
    description: 'Elite professional passing assessment and training.',
    instructions: [
      'Complete comprehensive passing evaluation',
      'Must meet professional accuracy standards',
      'Include all passing types and distances',
      'Add maximum pressure and fatigue',
      'Test decision-making under stress',
      'Analyze performance with video'
    ],
    benefits: ['Establishes pro standards', 'Identifies weaknesses', 'Builds elite passing'],
    variations: ['Increase difficulty', 'Add match scenarios'],
    setup: `
    Professional Assessment:
    
    10 Passing Categories:
    C1: Short passing (50 attempts)
    C2: Medium passing (40 attempts)
    C3: Long passing (30 attempts)
    C4: Through balls (25 attempts)
    C5: Crosses (20 attempts)
    C6: Under pressure (30 attempts)
    C7: Weak foot (25 attempts)
    C8: First time (20 attempts)
    C9: Vision test (15 attempts)
    C10: Match simulation (20 attempts)
    
    Professional standards required
    `,
    execution: `
    Professional Standards:
    
    C1: 48/50 (96%) - Short accuracy
    C2: 36/40 (90%) - Medium range
    C3: 24/30 (80%) - Long distance
    C4: 20/25 (80%) - Through balls
    C5: 16/20 (80%) - Crossing
    C6: 27/30 (90%) - Under pressure
    C7: 20/25 (80%) - Weak foot
    C8: 18/20 (90%) - First time
    C9: 13/15 (87%) - Vision
    C10: 16/20 (80%) - Match sim
    
    Total Required: 238/275 (87%)
    
    Analysis Points:
    • Technical consistency
    • Decision-making speed
    • Pressure handling
    • Weak foot development
    • Game intelligence
    
    Pro Pass: 238/275
    Elite Pro: 260/275
    `
  },
  {
    id: 'pass-pro-2',
    name: 'Elite Match Passing',
    position: 'midfielder',
    level: 'pro',
    category: 'basic-passing',
    duration: '40-45 minutes',
    equipment: ['4 footballs', '16 cones', '12 bibs'],
    description: 'Ultimate passing test under maximum match conditions.',
    instructions: [
      'Simulate high-level match passing scenarios',
      'Include physical and mental pressure',
      'Test passing under extreme fatigue',
      'Add crowd noise and time pressure',
      'Require 90% pass completion rate',
      'Include leadership and communication'
    ],
    benefits: ['Tests elite mentality', 'Develops match passing', 'Builds championship standards'],
    variations: ['Add injury simulation', 'Include weather conditions'],
    setup: `
    Elite Match Conditions:
    
    ┌─────────────────────────┐
    │     Match Simulation    │
    │                         │
    │  D1  D2  D3  D4  D5    │ ← Elite Defenders
    │    ↘  ↓   ↓  ↙         │
    │      ↘ ↓ ↓ ↙           │
    │        P ⚽             │ ← Pro Midfielder
    │                         │
    │  T1  T2  T3  T4  T5    │ ← Target Players
    └─────────────────────────┘
    
    Maximum pressure environment:
    • Elite opposition
    • Physical challenges
    • Mental pressure
    • Fatigue protocols
    • Time constraints
    `,
    execution: `
    Elite Match Scenarios:
    
    1. Championship Final Passing
    2. European Cup Distribution
    3. World Cup Pressure
    4. Derby Match Intensity
    5. Title Decider Passing
    6. Comeback Situation
    7. Extra Time Fatigue
    8. Penalty Shootout Pressure
    
    Match Conditions:
    • 90-minute simulation
    • Physical contact allowed
    • Crowd noise (speakers)
    • Time pressure
    • Consequence awareness
    • Leadership required
    
    Elite Standards:
    • 90% pass completion
    • 0 critical errors
    • Maintain quality under fatigue
    • Show leadership
    • Championship mentality
    
    This defines world-class passing
    `
  }
];