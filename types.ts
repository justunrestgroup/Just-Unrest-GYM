
export enum BMICategory {
  Underweight = 'Underweight',
  Normal = 'Normal',
  Overweight = 'Overweight',
  Obese = 'Obese',
}

export interface WorkoutDay {
  day: string;
  title: string;
  exercises: string[];
}

export type WorkoutPlan = Record<BMICategory, WorkoutDay[]>;
export type NutritionalAdvice = Record<BMICategory, string[]>;
