import { PhysicalProgram } from '../types/drill';

export const physicalPrograms: PhysicalProgram[] = [
  {
    level: 'beginner',
    duration: '45-60 minutes',
    sessionsPerWeek: 3,
    progressionTimeframe: '8-12 weeks',
    nextLevelRequirements: [
      'Complete 20-minute continuous jog',
      'Perform 15 proper push-ups',
      'Hold plank for 60 seconds',
      'Complete 20 bodyweight squats with proper form',
      'Sprint 50m in under 8 seconds'
    ],
    stamina: [
      {
        name: 'Light Jogging',
        sets: 1,
        reps: '10-15 minutes',
        rest: '2-3 minutes',
        description: 'Steady-pace jogging to build aerobic base',
        progression: 'Increase duration by 2 minutes weekly'
      },
      {
        name: 'Walking Recovery',
        sets: 3,
        reps: '2 minutes',
        rest: '1 minute jog',
        description: 'Active recovery between jogging intervals',
        progression: 'Reduce walking time, increase jogging'
      },
      {
        name: 'Basic Interval Training',
        sets: 5,
        reps: '30 seconds',
        rest: '90 seconds',
        description: 'Moderate intensity running intervals',
        progression: 'Increase work time to 45 seconds'
      }
    ],
    speed: [
      {
        name: 'Short Sprints',
        sets: 6,
        reps: '20 meters',
        rest: '60 seconds',
        description: 'Focus on acceleration and running form',
        progression: 'Increase distance to 30 meters'
      },
      {
        name: 'High Knees',
        sets: 3,
        reps: '20 seconds',
        rest: '40 seconds',
        description: 'Quick feet movement to improve leg turnover',
        progression: 'Increase duration to 30 seconds'
      },
      {
        name: 'Butt Kicks',
        sets: 3,
        reps: '20 seconds',
        rest: '40 seconds',
        description: 'Heel-to-glute kicks for hamstring activation',
        progression: 'Increase speed and duration'
      }
    ],
    core: [
      {
        name: 'Basic Plank',
        sets: 3,
        reps: '20-30 seconds',
        rest: '30 seconds',
        description: 'Hold straight body position on forearms',
        progression: 'Increase hold time by 10 seconds weekly'
      },
      {
        name: 'Crunches',
        sets: 3,
        reps: '10-15',
        rest: '30 seconds',
        description: 'Basic abdominal strengthening exercise',
        progression: 'Increase reps by 5 weekly'
      },
      {
        name: 'Dead Bug',
        sets: 2,
        reps: '8 each side',
        rest: '30 seconds',
        description: 'Core stability with opposite arm/leg movement',
        progression: 'Increase to 12 reps each side'
      }
    ],
    upperBody: [
      {
        name: 'Wall Push-ups',
        sets: 3,
        reps: '8-12',
        rest: '45 seconds',
        description: 'Modified push-ups against wall for beginners',
        progression: 'Progress to incline push-ups'
      },
      {
        name: 'Arm Circles',
        sets: 2,
        reps: '15 each direction',
        rest: '30 seconds',
        description: 'Shoulder mobility and light strengthening',
        progression: 'Add light weights (1-2 lbs)'
      },
      {
        name: 'Modified Pull-ups',
        sets: 2,
        reps: '5-8',
        rest: '60 seconds',
        description: 'Assisted pull-ups using resistance band',
        progression: 'Reduce assistance gradually'
      }
    ],
    lowerBody: [
      {
        name: 'Bodyweight Squats',
        sets: 3,
        reps: '10-15',
        rest: '45 seconds',
        description: 'Basic squat movement focusing on form',
        progression: 'Increase reps to 20, add jump squats'
      },
      {
        name: 'Lunges',
        sets: 2,
        reps: '8 each leg',
        rest: '45 seconds',
        description: 'Forward lunges for leg strength and balance',
        progression: 'Add reverse and lateral lunges'
      },
      {
        name: 'Calf Raises',
        sets: 3,
        reps: '15-20',
        rest: '30 seconds',
        description: 'Rise up on toes to strengthen calves',
        progression: 'Single-leg calf raises'
      }
    ]
  },
  {
    level: 'intermediate',
    duration: '60-75 minutes',
    sessionsPerWeek: 4,
    progressionTimeframe: '10-14 weeks',
    nextLevelRequirements: [
      'Complete 30-minute continuous run',
      'Perform 25 proper push-ups',
      'Hold plank for 90 seconds',
      'Complete 30 jump squats consecutively',
      'Sprint 100m in under 15 seconds'
    ],
    stamina: [
      {
        name: 'Steady State Running',
        sets: 1,
        reps: '20-25 minutes',
        rest: '3-5 minutes',
        description: 'Continuous running at moderate intensity',
        progression: 'Increase duration by 3 minutes weekly'
      },
      {
        name: 'Tempo Intervals',
        sets: 6,
        reps: '2 minutes',
        rest: '90 seconds',
        description: 'Comfortably hard pace intervals',
        progression: 'Increase work time to 3 minutes'
      },
      {
        name: 'Fartlek Training',
        sets: 1,
        reps: '15 minutes',
        rest: 'N/A',
        description: 'Varied pace running with speed surges',
        progression: 'Increase total time and surge intensity'
      }
    ],
    speed: [
      {
        name: 'Sprint Intervals',
        sets: 8,
        reps: '40 meters',
        rest: '90 seconds',
        description: 'Near-maximum effort sprints',
        progression: 'Increase distance to 60 meters'
      },
      {
        name: 'Ladder Drills',
        sets: 4,
        reps: '2 patterns',
        rest: '60 seconds',
        description: 'Agility ladder for foot speed and coordination',
        progression: 'Add more complex patterns'
      },
      {
        name: 'Shuttle Runs',
        sets: 5,
        reps: '10-20-10 meters',
        rest: '90 seconds',
        description: 'Change of direction speed training',
        progression: 'Increase distance and reduce rest'
      }
    ],
    core: [
      {
        name: 'Standard Plank',
        sets: 3,
        reps: '45-60 seconds',
        rest: '45 seconds',
        description: 'Hold straight body position on forearms',
        progression: 'Add leg lifts or arm reaches'
      },
      {
        name: 'Russian Twists',
        sets: 3,
        reps: '20-25',
        rest: '30 seconds',
        description: 'Seated torso rotation with feet elevated',
        progression: 'Add medicine ball or weight'
      },
      {
        name: 'Mountain Climbers',
        sets: 3,
        reps: '30 seconds',
        rest: '30 seconds',
        description: 'Dynamic plank with alternating knee drives',
        progression: 'Increase speed and duration'
      },
      {
        name: 'Bicycle Crunches',
        sets: 3,
        reps: '15 each side',
        rest: '30 seconds',
        description: 'Alternating elbow to knee crunches',
        progression: 'Increase reps and slow the movement'
      }
    ],
    upperBody: [
      {
        name: 'Push-ups',
        sets: 3,
        reps: '12-18',
        rest: '60 seconds',
        description: 'Standard push-ups with proper form',
        progression: 'Add diamond or wide-grip variations'
      },
      {
        name: 'Pike Push-ups',
        sets: 2,
        reps: '8-12',
        rest: '60 seconds',
        description: 'Inverted V position push-ups for shoulders',
        progression: 'Elevate feet on bench'
      },
      {
        name: 'Tricep Dips',
        sets: 3,
        reps: '10-15',
        rest: '45 seconds',
        description: 'Chair or bench dips for tricep strength',
        progression: 'Extend legs further or add weight'
      }
    ],
    lowerBody: [
      {
        name: 'Jump Squats',
        sets: 3,
        reps: '15-20',
        rest: '60 seconds',
        description: 'Explosive squat jumps for power',
        progression: 'Add tuck jumps or single-leg variants',
        gymAlternative: {
          name: 'Barbell Squats',
          sets: 3,
          reps: '12-15',
          rest: '90 seconds',
          description: 'Barbell back squats with moderate weight',
          equipment: ['Barbell', 'Squat rack', 'Safety bars'],
          progression: 'Increase weight by 10-20 lbs'
        }
      },
      {
        name: 'Walking Lunges',
        sets: 3,
        reps: '12 each leg',
        rest: '45 seconds',
        description: 'Forward walking lunges with alternating legs',
        progression: 'Add reverse lunges and lateral lunges',
        gymAlternative: {
          name: 'Bulgarian Split Squats',
          sets: 3,
          reps: '10 each leg',
          rest: '60 seconds',
          description: 'Rear foot elevated split squats with dumbbells',
          equipment: ['Dumbbells', 'Bench'],
          progression: 'Increase weight by 5-10 lbs'
        }
      },
      {
        name: 'Single-leg Glute Bridges',
        sets: 2,
        reps: '10 each leg',
        rest: '30 seconds',
        description: 'Hip bridge on one leg for glute strength',
        progression: 'Add pause at top or resistance band',
        gymAlternative: {
          name: 'Hip Thrust Machine',
          sets: 2,
          reps: '12-15',
          rest: '60 seconds',
          description: 'Machine hip thrusts for glute development',
          equipment: ['Hip thrust machine'],
          progression: 'Increase weight by 10-20 lbs'
        }
      }
    ]
  },
  {
    level: 'semi-pro',
    duration: '75-90 minutes',
    sessionsPerWeek: 5,
    progressionTimeframe: '12-16 weeks',
    nextLevelRequirements: [
      'Complete 45-minute continuous run',
      'Perform 40 proper push-ups',
      'Hold plank for 2 minutes',
      'Complete 50 jump squats consecutively',
      'Sprint 200m in under 28 seconds'
    ],
    stamina: [
      {
        name: 'Long Distance Running',
        sets: 1,
        reps: '30-40 minutes',
        rest: '5 minutes',
        description: 'Sustained aerobic running for endurance base',
        progression: 'Increase duration by 5 minutes bi-weekly'
      },
      {
        name: 'Threshold Intervals',
        sets: 5,
        reps: '4 minutes',
        rest: '2 minutes',
        description: 'Lactate threshold pace intervals',
        progression: 'Increase work time to 6 minutes'
      },
      {
        name: 'Hill Repeats',
        sets: 6,
        reps: '90 seconds uphill',
        rest: 'Jog down recovery',
        description: 'Uphill running for strength and power',
        progression: 'Increase gradient or duration'
      }
    ],
    speed: [
      {
        name: 'Flying Sprints',
        sets: 6,
        reps: '60 meters',
        rest: '3 minutes',
        description: 'Build-up to maximum speed sprints',
        progression: 'Increase distance to 80 meters'
      },
      {
        name: 'Resisted Sprints',
        sets: 5,
        reps: '30 meters',
        rest: '2 minutes',
        description: 'Sprint with resistance band or sled',
        progression: 'Increase resistance or distance'
      },
      {
        name: 'Plyometric Bounds',
        sets: 4,
        reps: '8 bounds',
        rest: '90 seconds',
        description: 'Explosive bounding for stride power',
        progression: 'Increase bounds to 12 or add height'
      }
    ],
    core: [
      {
        name: 'Plank Variations',
        sets: 4,
        reps: '60-90 seconds',
        rest: '45 seconds',
        description: 'Side planks, single-arm/leg planks',
        progression: 'Add movement or instability'
      },
      {
        name: 'Hanging Leg Raises',
        sets: 3,
        reps: '12-15',
        rest: '60 seconds',
        description: 'Hang from bar and raise legs to 90 degrees',
        progression: 'Raise to chest or add weight'
      },
      {
        name: 'Turkish Get-ups',
        sets: 2,
        reps: '5 each side',
        rest: '90 seconds',
        description: 'Complex movement from lying to standing',
        progression: 'Add weight or increase reps'
      },
      {
        name: 'V-ups',
        sets: 3,
        reps: '15-20',
        rest: '45 seconds',
        description: 'Simultaneous leg and torso raise',
        progression: 'Add weight or slow the movement'
      }
    ],
    upperBody: [
      {
        name: 'Weighted Push-ups',
        sets: 4,
        reps: '15-20',
        rest: '90 seconds',
        description: 'Push-ups with weight vest or plate',
        progression: 'Increase weight or add plyometric element'
      },
      {
        name: 'Handstand Push-ups',
        sets: 3,
        reps: '5-8',
        rest: '2 minutes',
        description: 'Inverted push-ups against wall',
        progression: 'Move to freestanding handstand push-ups'
      },
      {
        name: 'Pull-ups',
        sets: 4,
        reps: '8-12',
        rest: '90 seconds',
        description: 'Full range pull-ups with proper form',
        progression: 'Add weight or increase reps to 15'
      }
    ],
    lowerBody: [
      {
        name: 'Pistol Squats',
        sets: 3,
        reps: '5-8 each leg',
        rest: '90 seconds',
        description: 'Single-leg squats to full depth',
        progression: 'Add weight or increase reps'
      },
      {
        name: 'Bulgarian Split Squats',
        sets: 3,
        reps: '12-15 each leg',
        rest: '60 seconds',
        description: 'Rear foot elevated single-leg squats',
        progression: 'Add weight or jump variation'
      },
      {
        name: 'Single-leg Deadlifts',
        sets: 3,
        reps: '10 each leg',
        rest: '60 seconds',
        description: 'Balance and posterior chain strength',
        progression: 'Add weight or increase range of motion'
      }
    ]
  },
  {
    level: 'academy',
    duration: '90-105 minutes',
    sessionsPerWeek: 6,
    progressionTimeframe: '16-20 weeks',
    nextLevelRequirements: [
      'Complete 60-minute continuous run',
      'Perform 60 proper push-ups',
      'Hold plank for 3 minutes',
      'Complete 100 jump squats consecutively',
      'Sprint 400m in under 65 seconds'
    ],
    stamina: [
      {
        name: 'Aerobic Base Building',
        sets: 1,
        reps: '45-60 minutes',
        rest: '5-10 minutes',
        description: 'Long steady runs for aerobic capacity',
        progression: 'Increase duration and maintain pace'
      },
      {
        name: 'VO2 Max Intervals',
        sets: 6,
        reps: '3 minutes',
        rest: '3 minutes',
        description: 'High-intensity intervals at VO2 max pace',
        progression: 'Increase work time or reduce rest'
      },
      {
        name: 'Lactate Tolerance',
        sets: 4,
        reps: '6 minutes',
        rest: '4 minutes',
        description: 'Sustained high-intensity efforts',
        progression: 'Increase duration or intensity'
      }
    ],
    speed: [
      {
        name: 'Acceleration Development',
        sets: 8,
        reps: '30 meters',
        rest: '3 minutes',
        description: 'Maximum acceleration from various starts',
        progression: 'Add reaction elements or resistance'
      },
      {
        name: 'Speed Endurance',
        sets: 4,
        reps: '150 meters',
        rest: '5 minutes',
        description: 'Maintaining speed over longer distances',
        progression: 'Increase distance to 200m'
      },
      {
        name: 'Complex Agility',
        sets: 6,
        reps: '30 seconds',
        rest: '90 seconds',
        description: 'Multi-directional agility patterns',
        progression: 'Add decision-making elements'
      }
    ],
    core: [
      {
        name: 'Advanced Plank Series',
        sets: 3,
        reps: '2-3 minutes',
        rest: '60 seconds',
        description: 'Dynamic planks with movement patterns',
        progression: 'Add external load or instability'
      },
      {
        name: 'Weighted Sit-ups',
        sets: 4,
        reps: '20-25',
        rest: '60 seconds',
        description: 'Sit-ups with medicine ball or plate',
        progression: 'Increase weight or add explosive element'
      },
      {
        name: 'Anti-rotation Holds',
        sets: 3,
        reps: '45 seconds each side',
        rest: '45 seconds',
        description: 'Pallof press or similar anti-rotation exercise',
        progression: 'Increase resistance or duration'
      }
    ],
    upperBody: [
      {
        name: 'Weighted Pull-ups',
        sets: 4,
        reps: '10-15',
        rest: '2 minutes',
        description: 'Pull-ups with additional weight',
        progression: 'Increase weight or add explosive element'
      },
      {
        name: 'Plyometric Push-ups',
        sets: 4,
        reps: '8-12',
        rest: '90 seconds',
        description: 'Explosive push-ups with hand claps',
        progression: 'Add multiple claps or elevation'
      },
      {
        name: 'Muscle-ups',
        sets: 3,
        reps: '3-5',
        rest: '2 minutes',
        description: 'Pull-up to dip transition movement',
        progression: 'Increase reps or add weight'
      }
    ],
    lowerBody: [
      {
        name: 'Weighted Jump Squats',
        sets: 4,
        reps: '12-15',
        rest: '90 seconds',
        description: 'Jump squats with vest or dumbbells',
        progression: 'Increase weight or jump height'
      },
      {
        name: 'Depth Jumps',
        sets: 4,
        reps: '5-8',
        rest: '2 minutes',
        description: 'Drop from box and immediately jump up',
        progression: 'Increase box height or add second jump'
      },
      {
        name: 'Single-leg Box Steps',
        sets: 3,
        reps: '15 each leg',
        rest: '60 seconds',
        description: 'Step-ups with knee drive and control',
        progression: 'Add weight or increase box height'
      }
    ]
  },
  {
    level: 'pro',
    duration: '105-120 minutes',
    sessionsPerWeek: 6,
    progressionTimeframe: '20-24 weeks',
    nextLevelRequirements: [
      'Maintain elite fitness standards year-round',
      'Complete sport-specific fitness tests',
      'Demonstrate advanced movement competency',
      'Show consistent performance under fatigue',
      'Meet position-specific physical demands'
    ],
    stamina: [
      {
        name: 'Periodized Endurance',
        sets: 1,
        reps: '60-90 minutes',
        rest: 'As needed',
        description: 'Varied intensity long runs based on season',
        progression: 'Periodize based on competitive calendar'
      },
      {
        name: 'Sport-specific Intervals',
        sets: 8,
        reps: '90 seconds',
        rest: '90 seconds',
        description: 'Match-intensity intervals with ball work',
        progression: 'Increase complexity and decision-making'
      },
      {
        name: 'Recovery Protocols',
        sets: 1,
        reps: '20-30 minutes',
        rest: 'N/A',
        description: 'Active recovery and regeneration work',
        progression: 'Optimize based on training load'
      }
    ],
    speed: [
      {
        name: 'Maximal Velocity',
        sets: 6,
        reps: '40-60 meters',
        rest: '4-5 minutes',
        description: 'Top speed development with full recovery',
        progression: 'Maintain speed while adding complexity'
      },
      {
        name: 'Change of Direction',
        sets: 8,
        reps: '15 seconds',
        rest: '2 minutes',
        description: 'Multi-directional speed with ball',
        progression: 'Add reactive and decision elements'
      },
      {
        name: 'Speed Reserve',
        sets: 4,
        reps: '200 meters',
        rest: '6 minutes',
        description: 'Maintaining speed over match distances',
        progression: 'Increase distance or reduce rest'
      }
    ],
    core: [
      {
        name: 'Loaded Carries',
        sets: 4,
        reps: '40 meters',
        rest: '90 seconds',
        description: 'Farmer walks, suitcase carries, overhead carries',
        progression: 'Increase load or distance'
      },
      {
        name: 'Rotational Power',
        sets: 4,
        reps: '8-10 each side',
        rest: '90 seconds',
        description: 'Medicine ball throws and rotational exercises',
        progression: 'Increase velocity and load'
      },
      {
        name: 'Isometric Holds',
        sets: 3,
        reps: '60-90 seconds',
        rest: '60 seconds',
        description: 'Various plank and hold positions',
        progression: 'Add perturbations and instability'
      }
    ],
    upperBody: [
      {
        name: 'Olympic Lifting Variations',
        sets: 5,
        reps: '3-5',
        rest: '3 minutes',
        description: 'Power cleans, snatches, and variations',
        progression: 'Increase load and technical proficiency'
      },
      {
        name: 'Plyometric Circuits',
        sets: 3,
        reps: '30 seconds',
        rest: '90 seconds',
        description: 'Upper body explosive movement circuits',
        progression: 'Increase complexity and speed'
      },
      {
        name: 'Unilateral Strength',
        sets: 3,
        reps: '8-10 each arm',
        rest: '90 seconds',
        description: 'Single-arm pressing and pulling movements',
        progression: 'Increase load and stability challenges'
      }
    ],
    lowerBody: [
      {
        name: 'Olympic Squats',
        sets: 5,
        reps: '3-5',
        rest: '3 minutes',
        description: 'Back squats, front squats with heavy loads',
        progression: 'Periodize load based on training phase'
      },
      {
        name: 'Reactive Strength',
        sets: 5,
        reps: '5-8',
        rest: '2 minutes',
        description: 'Depth jumps, reactive jumps, bounds',
        progression: 'Increase reactive demands'
      },
      {
        name: 'Unilateral Power',
        sets: 4,
        reps: '6-8 each leg',
        rest: '90 seconds',
        description: 'Single-leg jumps, hops, and bounds',
        progression: 'Increase distance and height'
      }
    ]
  }
];