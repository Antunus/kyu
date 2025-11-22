import React, { useState } from 'react';
import { Hash, CheckCircle, XCircle, Info } from 'lucide-react';

export default function ArmstrongNumberChecker() {
  const [number, setNumber] = useState('');
  const [result, setResult] = useState(null);

  const checkArmstrong = () => {
    if (!number || number <= 0) {
      alert('Please enter a valid positive number');
      return;
    }

    const num = parseInt(number);
    const numStr = num.toString();
    const numDigits = numStr.length;
    let sum = 0;
    const breakdown = [];

    // Loop through each digit
    for (let i = 0; i < numStr.length; i++) {
      const digit = parseInt(numStr[i]);
      const powered = Math.pow(digit, numDigits);
      sum += powered;
      breakdown.push({
        digit: digit,
        power: numDigits,
        result: powered
      });
    }

    const isArmstrong = sum === num;

    setResult({
      number: num,
      sum: sum,
      isArmstrong: isArmstrong,
      numDigits: numDigits,
      breakdown: breakdown
    });
  };

  const generateRandomArmstrong = () => {
    const armstrongNumbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407, 1634, 8208, 9474];
    const random = armstrongNumbers[Math.floor(Math.random() * armstrongNumbers.length)];
    setNumber(random.toString());
    setResult(null);
  };

  const reset = () => {
    setNumber('');
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <Hash className="w-8 h-8 text-purple-600" />
            <h1 className="text-3xl font-bold text-gray-800">Armstrong Number Checker</h1>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">What is an Armstrong Number?</p>
              <p>An Armstrong number (also called narcissistic number) is a number that equals the sum of its own digits each raised to the power of the number of digits.</p>
              <p className="mt-2"><strong>Example:</strong> 153 = 1³ + 5³ + 3³ = 1 + 125 + 27 = 153</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter a Number
              </label>
              <input
                type="number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && checkArmstrong()}
                className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter a positive number"
                min="0"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={checkArmstrong}
                className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                Check Armstrong Number
              </button>
              <button
                onClick={generateRandomArmstrong}
                className="px-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Try Example
              </button>
              <button
                onClick={reset}
                className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>

          {result && (
            <div className="mt-8 space-y-6">
              <div className={`p-6 rounded-lg border-2 ${
                result.isArmstrong 
                  ? 'bg-green-50 border-green-300' 
                  : 'bg-red-50 border-red-300'
              }`}>
                <div className={`flex items-center gap-3 ${
                  result.isArmstrong ? 'text-green-700' : 'text-red-700'
                }`}>
                  {result.isArmstrong ? (
                    <CheckCircle className="w-8 h-8" />
                  ) : (
                    <XCircle className="w-8 h-8" />
                  )}
                  <div>
                    <h2 className="text-2xl font-bold">
                      {result.isArmstrong 
                        ? `${result.number} is an Armstrong Number!` 
                        : `${result.number} is NOT an Armstrong Number`}
                    </h2>
                    <p className="text-lg mt-1">
                      Sum of powered digits: <strong>{result.sum}</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Calculation Breakdown</h3>
                
                <div className="bg-white rounded-lg p-4 mb-4">
                  <p className="text-gray-700 mb-2">
                    <strong>Number of digits:</strong> {result.numDigits}
                  </p>
                  <p className="text-gray-700">
                    <strong>Formula:</strong> Each digit raised to the power of {result.numDigits}
                  </p>
                </div>

                <div className="space-y-3">
                  {result.breakdown.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 bg-purple-50 p-3 rounded-lg">
                      <div className="w-12 h-12 bg-purple-600 text-white rounded-lg flex items-center justify-center text-xl font-bold">
                        {item.digit}
                      </div>
                      <div className="flex-1">
                        <div className="text-gray-700">
                          <span className="font-mono text-lg">
                            {item.digit}
                            <sup>{item.power}</sup> = {item.result}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t-2 border-purple-300">
                  <div className="flex items-center justify-between text-lg">
                    <span className="font-semibold text-gray-700">Total Sum:</span>
                    <span className="font-mono text-xl font-bold text-purple-600">
                      {result.breakdown.map(item => item.result).join(' + ')} = {result.sum}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-lg mt-2">
                    <span className="font-semibold text-gray-700">Original Number:</span>
                    <span className="font-mono text-xl font-bold text-purple-600">{result.number}</span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className={`text-center font-bold text-lg ${
                      result.isArmstrong ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {result.sum} {result.isArmstrong ? '=' : '≠'} {result.number}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                <p className="text-sm text-indigo-800">
                  <strong>Common Armstrong Numbers:</strong> 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407, 1634, 8208, 9474
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}