
import { BMICategory, WorkoutPlan, NutritionalAdvice } from './types';

export const BMI_CONFIG: Record<BMICategory, {
    color: string;
    progressBarColor: string;
    description: string;
}> = {
    [BMICategory.Underweight]: {
        color: 'text-yellow-400',
        progressBarColor: 'stroke-yellow-400',
        description: 'You may be underweight. Focus on building muscle mass and healthy fats.'
    },
    [BMICategory.Normal]: {
        color: 'text-green-500',
        progressBarColor: 'stroke-green-500',
        description: 'You have a healthy weight. Maintain your fitness with a balanced routine.'
    },
    [BMICategory.Overweight]: {
        color: 'text-red-500',
        progressBarColor: 'stroke-red-500',
        description: 'You may be overweight. A mix of cardio and strength training is recommended.'
    },
    [BMICategory.Obese]: {
        color: 'text-red-700',
        progressBarColor: 'stroke-red-700',
        description: 'You may be obese. Focus on consistent cardio and consult a professional.'
    },
};

export const WORKOUT_PLANS: WorkoutPlan = {
  [BMICategory.Underweight]: [
    { day: 'Day 1', title: 'Push Day (Chest, Shoulders, Triceps)', exercises: ['Bench Press: 3 sets of 8-12 reps', 'Overhead Press: 3 sets of 8-12 reps', 'Incline Dumbbell Press: 3 sets of 10-15 reps', 'Tricep Pushdowns: 3 sets of 10-15 reps'] },
    { day: 'Day 2', title: 'Pull Day (Back, Biceps)', exercises: ['Pull-Ups or Lat Pulldowns: 3 sets to failure', 'Bent-Over Rows: 3 sets of 8-12 reps', 'Face Pulls: 3 sets of 15-20 reps', 'Bicep Curls: 3 sets of 10-15 reps'] },
    { day: 'Day 3', title: 'Leg Day (Quads, Hamstrings, Calves)', exercises: ['Squats: 3 sets of 8-12 reps', 'Romanian Deadlifts: 3 sets of 10-15 reps', 'Leg Press: 3 sets of 12-15 reps', 'Calf Raises: 4 sets of 15-20 reps'] },
    { day: 'Day 4', title: 'Push Day 2', exercises: ['Dumbbell Shoulder Press: 3 sets of 10-15 reps', 'Dips: 3 sets to failure', 'Lateral Raises: 3 sets of 12-15 reps', 'Skull Crushers: 3 sets of 10-12 reps'] },
    { day: 'Day 5', title: 'Pull Day 2', exercises: ['T-Bar Rows: 3 sets of 8-12 reps', 'Single Arm Dumbbell Rows: 3 sets of 10-12 reps/arm', 'Hammer Curls: 3 sets of 10-15 reps', 'Chin-Ups: 3 sets to failure'] },
    { day: 'Day 6', title: 'Active Recovery / Full Body', exercises: ['Light jogging or cycling for 20 minutes', 'Foam Rolling', 'Stretching', 'Plank: 3 sets, hold as long as possible'] },
  ],
  [BMICategory.Normal]: [
    { day: 'Day 1', title: 'Full Body Strength A', exercises: ['Goblet Squats: 3x10-12', 'Push-Ups: 3x to failure', 'Dumbbell Rows: 3x10-12 per arm', 'Plank: 3x 60s hold'] },
    { day: 'Day 2', title: 'Cardio & Core', exercises: ['30-45 minutes of moderate cardio (run, cycle, swim)', 'Hanging Leg Raises: 3x15', 'Russian Twists: 3x20', 'Crunches: 3x20'] },
    { day: 'Day 3', title: 'Full Body Strength B', exercises: ['Deadlifts: 3x5-8', 'Overhead Press: 3x8-10', 'Pull-Ups: 3x to failure', 'Lunges: 3x10 per leg'] },
    { day: 'Day 4', title: 'Active Recovery', exercises: ['Yoga or Pilates session', 'Light 30-minute walk', 'Stretching and mobility work'] },
    { day: 'Day 5', title: 'HIIT (High-Intensity Interval Training)', exercises: ['Burpees: 20s on, 10s off x8', 'Kettlebell Swings: 20s on, 10s off x8', 'Jumping Jacks: 20s on, 10s off x8', 'Mountain Climbers: 20s on, 10s off x8'] },
    { day: 'Day 6', title: 'Flexibility & Rest', exercises: ['Deep stretching session', 'Foam rolling', 'Mindful meditation or rest day'] },
  ],
  [BMICategory.Overweight]: [
    { day: 'Day 1', title: 'Full Body Strength & Cardio', exercises: ['Bodyweight Squats: 3x15', 'Incline Push-Ups: 3x12', 'Dumbbell Rows: 3x12 per arm', '20 mins on elliptical/bike'] },
    { day: 'Day 2', title: 'Moderate Cardio', exercises: ['45-minute brisk walk or light jog'] },
    { day: 'Day 3', title: 'Full Body Strength & Cardio', exercises: ['Lunges: 3x10 per leg', 'Plank: 3x 45s hold', 'Lat Pulldowns: 3x12', '20 mins on rowing machine'] },
    { day: 'Day 4', title: 'Active Recovery', exercises: ['Light swimming or cycling for 30 minutes', 'Stretching'] },
    { day: 'Day 5', title: 'Circuit Training', exercises: ['(45s on, 15s off) x3 rounds: Jumping Jacks, Glute Bridges, Wall Sit, Arm Circles'] },
    { day: 'Day 6', title: 'Long Cardio & Rest', exercises: ['60-minute walk in nature', 'Rest and hydration'] },
  ],
  [BMICategory.Obese]: [
    { day: 'Day 1', title: 'Low-Impact Cardio', exercises: ['30-minute walk on a treadmill (slight incline)'] },
    { day: 'Day 2', title: 'Seated Strength Training', exercises: ['Seated Dumbbell Press: 3x12', 'Seated Leg Extensions: 3x15', 'Seated Cable Rows: 3x12'] },
    { day: 'Day 3', title: 'Low-Impact Cardio', exercises: ['30 minutes on a stationary bike'] },
    { day: 'Day 4', title: 'Core & Flexibility', exercises: ['Modified Plank (on knees): 3x30s', 'Cat-Cow Stretch: 3x10', 'Gentle seated stretches'] },
    { day: 'Day 5', title: 'Water Aerobics or Swimming', exercises: ['45 minutes of water-based exercise'] },
    { day: 'Day 6', title: 'Active Rest', exercises: ['Light 15-20 minute walk', 'Focus on hydration and mindful eating'] },
  ]
};

export const NUTRITIONAL_ADVICE: NutritionalAdvice = {
  [BMICategory.Underweight]: ['Eat calorie-dense, nutrient-rich foods.', 'Incorporate healthy fats like avocados, nuts, and seeds.', 'Increase protein intake to support muscle growth.', 'Don\'t skip meals; aim for 5-6 smaller meals per day.'],
  [BMICategory.Normal]: ['Maintain a balanced diet of lean proteins, complex carbs, and healthy fats.', 'Stay hydrated throughout the day.', 'Listen to your body\'s hunger and fullness cues.', 'Enjoy treats in moderation.'],
  [BMICategory.Overweight]: ['Focus on whole foods: fruits, vegetables, and lean proteins.', 'Reduce intake of processed foods, sugary drinks, and fried items.', 'Control portion sizes.', 'Increase water intake to aid metabolism.'],
  [BMICategory.Obese]: ['Prioritize a diet rich in fiber and lean protein to feel full longer.', 'Completely avoid sugary beverages and processed snacks.', 'Consult with a nutritionist for a personalized meal plan.', 'Drink plenty of water before and during meals.'],
};
