import { FitnessTest } from '../types/drill';

export const fitnessTests: FitnessTest[] = [
  {
    name: 'Cardiovascular Endurance Test',
    description: 'Continuous running test to assess aerobic fitness and stamina',
    instructions: [
      'Find a flat running surface (track, treadmill, or measured route)',
      'Warm up with 5-10 minutes of light jogging and stretching',
      'Run at a steady, sustainable pace for as long as possible',
      'Stop when you can no longer maintain the pace or need to walk',
      'Record your total running time',
      'Cool down with 5 minutes of walking and stretching'
    ],
    scoring: {
      beginner: 'Less than 10 minutes continuous running',
      intermediate: '10-20 minutes continuous running',
      'semi-pro': '20-35 minutes continuous running',
      academy: '35-50 minutes continuous running',
      pro: 'More than 50 minutes continuous running'
    },
    tips: [
      'Start conservatively - it\'s better to run too slow than too fast',
      'Focus on breathing rhythm and maintaining form',
      'Don\'t attempt this test if you have any health concerns',
      'Ensure proper hydration before and after the test'
    ]
  },
  {
    name: 'Push-up Strength Test',
    description: 'Maximum push-ups in 2 minutes to assess upper body strength and endurance',
    instructions: [
      'Start in standard push-up position (hands shoulder-width apart)',
      'Lower body until chest nearly touches the ground',
      'Push back up to full arm extension',
      'Maintain straight body line throughout the movement',
      'Count total completed push-ups in 2 minutes',
      'Rest as needed but timer continues running'
    ],
    scoring: {
      beginner: '0-10 proper push-ups',
      intermediate: '11-25 proper push-ups',
      'semi-pro': '26-40 proper push-ups',
      academy: '41-60 proper push-ups',
      pro: 'More than 60 proper push-ups'
    },
    tips: [
      'Quality over quantity - only count full range of motion reps',
      'Keep core engaged to maintain straight body position',
      'If you can\'t do standard push-ups, try knee push-ups first',
      'Take short rests when needed rather than compromising form'
    ]
  },
  {
    name: 'Core Stability Plank Test',
    description: 'Maximum plank hold time to assess core strength and stability',
    instructions: [
      'Start in forearm plank position (elbows under shoulders)',
      'Maintain straight line from head to heels',
      'Keep core engaged and avoid sagging or raising hips',
      'Hold position for as long as possible with proper form',
      'Stop when form breaks down significantly',
      'Record total hold time'
    ],
    scoring: {
      beginner: 'Less than 30 seconds',
      intermediate: '30 seconds to 1 minute',
      'semi-pro': '1-2 minutes',
      academy: '2-3 minutes',
      pro: 'More than 3 minutes'
    },
    tips: [
      'Focus on breathing normally throughout the hold',
      'Engage glutes and core muscles actively',
      'Stop if you feel lower back pain',
      'Practice regularly to improve hold time'
    ]
  },
  {
    name: 'Lower Body Power Test',
    description: 'Maximum bodyweight squats in 1 minute to assess leg strength and endurance',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower into squat position (thighs parallel to ground)',
      'Return to standing position with full hip and knee extension',
      'Maintain proper form throughout all repetitions',
      'Count total completed squats in 1 minute',
      'Rest as needed but timer continues'
    ],
    scoring: {
      beginner: '0-15 proper squats',
      intermediate: '16-30 proper squats',
      'semi-pro': '31-45 proper squats',
      academy: '46-65 proper squats',
      pro: 'More than 65 proper squats'
    },
    tips: [
      'Go down until thighs are parallel to the ground',
      'Keep knees in line with toes',
      'Maintain upright torso throughout the movement',
      'Focus on controlled movement rather than speed'
    ]
  },
  {
    name: 'Speed and Agility Test',
    description: '40-meter sprint test to assess acceleration and maximum speed',
    instructions: [
      'Mark a 40-meter distance on flat ground',
      'Warm up thoroughly with dynamic stretching',
      'Start from a standing position behind the start line',
      'Sprint at maximum effort to the finish line',
      'Have someone time you or use a stopwatch app',
      'Rest 3-5 minutes and repeat for best time'
    ],
    scoring: {
      beginner: 'More than 8.0 seconds',
      intermediate: '7.0-8.0 seconds',
      'semi-pro': '6.0-7.0 seconds',
      academy: '5.5-6.0 seconds',
      pro: 'Less than 5.5 seconds'
    },
    tips: [
      'Focus on driving with your arms for acceleration',
      'Stay low for the first 10-15 meters',
      'Gradually rise to upright running position',
      'Run through the finish line, don\'t slow down early'
    ]
  },
  {
    name: 'Flexibility and Mobility Test',
    description: 'Sit-and-reach test to assess hamstring and lower back flexibility',
    instructions: [
      'Sit on floor with legs straight and feet against a wall or box',
      'Place a ruler or measuring tape along your legs',
      'Slowly reach forward with both hands as far as possible',
      'Hold the furthest position for 2 seconds',
      'Measure the distance reached beyond your toes (or short of toes)',
      'Perform 3 attempts and record the best result'
    ],
    scoring: {
      beginner: 'Cannot reach toes (more than 5cm short)',
      intermediate: 'Can touch toes (within 5cm)',
      'semi-pro': 'Can reach 5-10cm beyond toes',
      academy: 'Can reach 10-15cm beyond toes',
      pro: 'Can reach more than 15cm beyond toes'
    },
    tips: [
      'Warm up with light movement before testing',
      'Keep legs straight and avoid bouncing',
      'Breathe normally and relax into the stretch',
      'Don\'t force the movement if you feel pain'
    ]
  }
];

export const assessmentGuidelines = {
  instructions: [
    'Complete all 6 fitness tests over 2-3 days to avoid fatigue',
    'Ensure proper warm-up before each test',
    'Focus on proper form rather than maximum performance',
    'Record your results honestly for accurate level placement',
    'Consult a healthcare provider if you have any health concerns',
    'Rest adequately between tests (at least 24 hours for strength tests)'
  ],
  interpretation: [
    'Your recommended level is based on your lowest scoring test',
    'It\'s better to start at a lower level and progress quickly than to start too high',
    'You can always adjust your program based on how you feel after the first few weeks',
    'Consider your training history and current activity level alongside test results',
    'If results vary widely between tests, start with the more conservative recommendation'
  ],
  safety: [
    'Stop any test immediately if you experience pain, dizziness, or unusual discomfort',
    'These tests are for general fitness assessment only, not medical diagnosis',
    'Modify or skip tests if you have existing injuries or medical conditions',
    'Ensure you have adequate space and proper footwear for movement tests',
    'Have water available and stay hydrated throughout the assessment'
  ]
};