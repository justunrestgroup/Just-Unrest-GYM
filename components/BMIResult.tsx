
import React, { useEffect, useState } from 'react';
import { BMICategory } from '../types';
import { BMI_CONFIG } from '../constants';

interface BMIResultProps {
  bmi: number;
  category: BMICategory;
}

const CircularProgress: React.FC<{ bmi: number, category: BMICategory }> = ({ bmi, category }) => {
  const [offset, setOffset] = useState(0);
  const config = BMI_CONFIG[category];
  const size = 200;
  const strokeWidth = 15;
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    // Clamp BMI for visual representation (e.g., 10 to 40)
    const minBmi = 10;
    const maxBmi = 40;
    const clampedBmi = Math.max(minBmi, Math.min(bmi, maxBmi));
    const progress = (clampedBmi - minBmi) / (maxBmi - minBmi);
    const newOffset = circumference * (1 - progress);
    
    // Animate the circle
    const animationFrame = requestAnimationFrame(() => {
        setOffset(newOffset);
    });

    return () => cancelAnimationFrame(animationFrame);
  }, [bmi, circumference]);


  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
      <circle
        className="stroke-gray-700"
        strokeWidth={strokeWidth}
        fill="none"
        cx={center}
        cy={center}
        r={radius}
      />
      <circle
        className={`${config.progressBarColor} transition-all duration-1000 ease-out`}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        fill="none"
        cx={center}
        cy={center}
        r={radius}
      />
    </svg>
  );
};


const BMIResult: React.FC<BMIResultProps> = ({ bmi, category }) => {
  const config = BMI_CONFIG[category];

  return (
    <section className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 bg-gray-800 p-8 rounded-2xl shadow-2xl">
      <div className="relative">
        <CircularProgress bmi={bmi} category={category} />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold">{bmi.toFixed(1)}</span>
            <span className="text-sm text-gray-400">BMI</span>
        </div>
      </div>
      <div className="text-center md:text-left">
        <p className="text-lg text-gray-300">Your Result</p>
        <h3 className={`text-4xl font-bold my-2 ${config.color}`}>{category}</h3>
        <p className="max-w-sm text-gray-400">{config.description}</p>
      </div>
    </section>
  );
};

export default BMIResult;
