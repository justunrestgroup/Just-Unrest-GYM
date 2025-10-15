
import React, { useState, useMemo } from 'react';
import { BMICategory } from './types';
import Header from './components/Header';
import BMICalculator from './components/BMICalculator';
import BMIResult from './components/BMIResult';
import WorkoutPlan from './components/WorkoutPlan';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [bmi, setBmi] = useState<number | null>(null);

  const bmiCategory = useMemo<BMICategory | null>(() => {
    if (bmi === null) return null;
    if (bmi < 18.5) return BMICategory.Underweight;
    if (bmi >= 18.5 && bmi <= 24.9) return BMICategory.Normal;
    if (bmi >= 25 && bmi <= 29.9) return BMICategory.Overweight;
    return BMICategory.Obese;
  }, [bmi]);

  const handleCalculate = (calculatedBmi: number) => {
    setBmi(calculatedBmi);
    // Scroll to the results section after calculation for better UX
    setTimeout(() => {
        const resultsElement = document.getElementById('results-section');
        if (resultsElement) {
            resultsElement.scrollIntoView({ behavior: 'smooth' });
        }
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
        <BMICalculator onCalculate={handleCalculate} />
        
        {bmi !== null && bmiCategory !== null && (
          <div id="results-section" className="mt-12 md:mt-20">
            <BMIResult bmi={bmi} category={bmiCategory} />
            <WorkoutPlan category={bmiCategory} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
