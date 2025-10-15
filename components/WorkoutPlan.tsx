
import React from 'react';
import { BMICategory } from '../types';
import { WORKOUT_PLANS, NUTRITIONAL_ADVICE, BMI_CONFIG } from '../constants';
import DumbbellIcon from './icons/DumbbellIcon';
import CheckIcon from './icons/CheckIcon';

interface WorkoutPlanProps {
  category: BMICategory;
}

const WorkoutPlan: React.FC<WorkoutPlanProps> = ({ category }) => {
  const plan = WORKOUT_PLANS[category];
  const advice = NUTRITIONAL_ADVICE[category];
  const config = BMI_CONFIG[category];

  return (
    <section className="mt-12 md:mt-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black uppercase tracking-wide flex items-center justify-center gap-4">
          <DumbbellIcon className={`w-10 h-10 ${config.color}`} />
          Your Custom Plan
        </h2>
        <p className="text-gray-400 mt-2">Here is a sample plan tailored to your <span className={`${config.color} font-bold`}>{category}</span> BMI category.</p>
      </div>

      <div className="bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl mb-12">
        <h3 className="text-2xl font-bold mb-4">Nutritional Advice</h3>
        <ul className="space-y-3">
          {advice.map((tip, index) => (
            <li key={index} className="flex items-start">
              <CheckIcon className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
              <span className="text-gray-300">{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-6 text-center">6-Day Workout Split</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plan.map((dayPlan) => (
            <div key={dayPlan.day} className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 hover:border-green-500 transition-colors duration-300 transform hover:-translate-y-1">
              <p className="text-sm font-semibold text-green-400">{dayPlan.day}</p>
              <h4 className="text-xl font-bold text-white mt-1 mb-3">{dayPlan.title}</h4>
              <ul className="space-y-2">
                {dayPlan.exercises.map((exercise, i) => (
                  <li key={i} className="text-gray-400 text-sm">{exercise}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkoutPlan;
