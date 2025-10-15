
import React, { useState } from 'react';

interface BMICalculatorProps {
  onCalculate: (bmi: number) => void;
}

const BMICalculator: React.FC<BMICalculatorProps> = ({ onCalculate }) => {
  const [age, setAge] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);
    const ageNum = parseInt(age, 10);

    if (isNaN(ageNum) || isNaN(heightNum) || isNaN(weightNum) || heightNum <= 0 || weightNum <= 0 || ageNum <= 0) {
      setError('Please enter valid, positive numbers for all fields.');
      return;
    }

    setError('');
    const heightInMeters = heightNum / 100;
    const bmi = weightNum / (heightInMeters * heightInMeters);
    onCalculate(bmi);
  };

  return (
    <section className="max-w-4xl mx-auto bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl">
      <h2 className="text-3xl font-bold text-center mb-6">Calculate Your BMI</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-gray-300 mb-2">Age</label>
          <input
            type="number"
            id="age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="e.g., 25"
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="height" className="block text-sm font-medium text-gray-300 mb-2">Height (cm)</label>
          <input
            type="number"
            id="height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="e.g., 180"
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="weight" className="block text-sm font-medium text-gray-300 mb-2">Weight (kg)</label>
          <input
            type="number"
            id="weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="e.g., 75"
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
          />
        </div>
        <div className="md:col-span-3 mt-4">
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg text-lg transition-transform transform hover:scale-105"
          >
            Calculate BMI
          </button>
        </div>
      </form>
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
    </section>
  );
};

export default BMICalculator;
