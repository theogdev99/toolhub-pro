import { useState, useEffect } from 'react'
import ToolPage from '../../components/ToolPage'
import { Button } from '@/components/ui/button'
import { Calculator, RotateCcw } from 'lucide-react'

const BMICalculator = () => {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [unit, setUnit] = useState('metric') // metric or imperial
  const [bmi, setBmi] = useState(null)
  const [category, setCategory] = useState('')
  const [healthyRange, setHealthyRange] = useState('')

  const calculateBMI = () => {
    if (!weight || !height) return

    let weightKg = parseFloat(weight)
    let heightM = parseFloat(height)

    if (unit === 'imperial') {
      // Convert pounds to kg and inches to meters
      weightKg = weightKg * 0.453592
      heightM = heightM * 0.0254
    } else {
      // Convert cm to meters
      heightM = heightM / 100
    }

    const bmiValue = weightKg / (heightM * heightM)
    setBmi(bmiValue)

    // Determine category
    let cat = ''
    if (bmiValue < 18.5) {
      cat = 'Underweight'
    } else if (bmiValue < 25) {
      cat = 'Normal weight'
    } else if (bmiValue < 30) {
      cat = 'Overweight'
    } else {
      cat = 'Obese'
    }
    setCategory(cat)

    // Calculate healthy weight range
    const minHealthyWeight = 18.5 * (heightM * heightM)
    const maxHealthyWeight = 24.9 * (heightM * heightM)
    
    if (unit === 'imperial') {
      const minLbs = Math.round(minHealthyWeight * 2.20462)
      const maxLbs = Math.round(maxHealthyWeight * 2.20462)
      setHealthyRange(`${minLbs} - ${maxLbs} lbs`)
    } else {
      setHealthyRange(`${Math.round(minHealthyWeight)} - ${Math.round(maxHealthyWeight)} kg`)
    }
  }

  const resetCalculator = () => {
    setWeight('')
    setHeight('')
    setBmi(null)
    setCategory('')
    setHealthyRange('')
  }

  const getBMIColor = () => {
    if (!bmi) return 'gray'
    if (bmi < 18.5) return 'blue'
    if (bmi < 25) return 'green'
    if (bmi < 30) return 'yellow'
    return 'red'
  }

  const seoContent = (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        BMI Calculator - Calculate Your Body Mass Index Online
      </h2>
      <div className="prose prose-lg max-w-none text-gray-600">
        <p className="mb-4">
          Calculate your Body Mass Index (BMI) with our free online BMI calculator. Determine if your weight 
          is in a healthy range and get personalized recommendations. Works with both metric (kg/cm) and 
          imperial (lbs/inches) units.
        </p>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-3">What is BMI?</h3>
        <p className="mb-4">
          Body Mass Index (BMI) is a simple calculation using a person's height and weight. The BMI is defined 
          as the body mass divided by the square of the body height, and is expressed in units of kg/m². 
          It provides a reliable indicator of body fatness for most people and is used to screen for weight 
          categories that may lead to health problems.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">BMI Categories</h3>
        <ul className="list-disc pl-6 mb-4">
          <li><strong>Underweight:</strong> BMI less than 18.5</li>
          <li><strong>Normal weight:</strong> BMI 18.5-24.9</li>
          <li><strong>Overweight:</strong> BMI 25-29.9</li>
          <li><strong>Obese:</strong> BMI 30 or greater</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">How to Calculate BMI</h3>
        <p className="mb-4">
          The BMI formula is: BMI = weight (kg) / height (m)²
        </p>
        <p className="mb-4">
          For imperial units: BMI = (weight in pounds × 703) / (height in inches)²
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">BMI Limitations</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Does not distinguish between muscle and fat mass</li>
          <li>May not be accurate for athletes with high muscle mass</li>
          <li>Does not account for age, sex, or ethnicity differences</li>
          <li>Should be used as a screening tool, not a diagnostic tool</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Health Implications</h3>
        <ul className="list-disc pl-6 mb-4">
          <li><strong>Underweight:</strong> May indicate malnutrition, eating disorders, or other health issues</li>
          <li><strong>Normal weight:</strong> Associated with lowest risk of weight-related health problems</li>
          <li><strong>Overweight:</strong> Increased risk of cardiovascular disease, diabetes, and other conditions</li>
          <li><strong>Obese:</strong> Significantly increased risk of serious health problems</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Tips for Maintaining Healthy Weight</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Eat a balanced diet rich in fruits, vegetables, and whole grains</li>
          <li>Exercise regularly - aim for at least 150 minutes of moderate activity per week</li>
          <li>Stay hydrated and limit sugary drinks</li>
          <li>Get adequate sleep (7-9 hours per night)</li>
          <li>Manage stress through healthy coping mechanisms</li>
          <li>Consult healthcare professionals for personalized advice</li>
        </ul>
      </div>
    </div>
  )

  const relatedTools = [
    { name: 'Age Calculator', path: '/tools/age-calculator', icon: Calculator },
    { name: 'Percentage Calculator', path: '/tools/percentage-calculator', icon: Calculator },
    { name: 'Unit Converter', path: '/tools/unit-converter', icon: Calculator }
  ]

  return (
    <ToolPage
      title="BMI Calculator"
      description="Calculate your Body Mass Index and determine if your weight is healthy"
      icon={Calculator}
      seoContent={seoContent}
      relatedTools={relatedTools}
    >
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">BMI Calculator</h2>
        
        {/* Unit Selection */}
        <div className="flex space-x-4">
          <button
            onClick={() => setUnit('metric')}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              unit === 'metric'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            Metric (kg/cm)
          </button>
          <button
            onClick={() => setUnit('imperial')}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              unit === 'imperial'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            Imperial (lbs/inches)
          </button>
        </div>

        {/* Input Fields */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Weight {unit === 'metric' ? '(kg)' : '(lbs)'}
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={unit === 'metric' ? 'Enter weight in kg' : 'Enter weight in pounds'}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Height {unit === 'metric' ? '(cm)' : '(inches)'}
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder={unit === 'metric' ? 'Enter height in cm' : 'Enter height in inches'}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Calculate Button */}
        <div className="flex space-x-4">
          <Button onClick={calculateBMI} disabled={!weight || !height} className="flex-1">
            <Calculator className="h-4 w-4 mr-2" />
            Calculate BMI
          </Button>
          <Button variant="outline" onClick={resetCalculator}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>

        {/* Results */}
        {bmi && (
          <div className="space-y-4">
            <div className={`bg-${getBMIColor()}-50 border border-${getBMIColor()}-200 rounded-lg p-6 text-center`}>
              <div className={`text-4xl font-bold text-${getBMIColor()}-600 mb-2`}>
                {bmi.toFixed(1)}
              </div>
              <div className={`text-lg font-medium text-${getBMIColor()}-700 mb-1`}>
                {category}
              </div>
              <div className="text-sm text-gray-600">
                Your BMI is {bmi.toFixed(1)}
              </div>
            </div>

            {/* BMI Scale */}
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-700">BMI Scale</div>
              <div className="relative h-6 bg-gradient-to-r from-blue-400 via-green-400 via-yellow-400 to-red-400 rounded-full">
                <div
                  className="absolute top-0 w-1 h-6 bg-black rounded-full transform -translate-x-1/2"
                  style={{ left: `${Math.min(Math.max((bmi - 15) / 25 * 100, 0), 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>15</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>40</span>
              </div>
            </div>

            {/* Healthy Weight Range */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-medium text-green-900 mb-2">Healthy Weight Range</h3>
              <p className="text-green-800">
                For your height, a healthy weight range is <strong>{healthyRange}</strong>
              </p>
            </div>

            {/* Category Information */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2">BMI Categories</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex justify-between">
                  <span>Underweight:</span>
                  <span className="text-blue-600">&lt; 18.5</span>
                </div>
                <div className="flex justify-between">
                  <span>Normal:</span>
                  <span className="text-green-600">18.5 - 24.9</span>
                </div>
                <div className="flex justify-between">
                  <span>Overweight:</span>
                  <span className="text-yellow-600">25 - 29.9</span>
                </div>
                <div className="flex justify-between">
                  <span>Obese:</span>
                  <span className="text-red-600">≥ 30</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="font-medium text-yellow-900 mb-2">Important Note:</h3>
          <p className="text-sm text-yellow-800">
            BMI is a screening tool and not a diagnostic tool. It does not account for muscle mass, 
            bone density, overall body composition, and racial and sex differences. Please consult 
            with a healthcare professional for a comprehensive health assessment.
          </p>
        </div>
      </div>
    </ToolPage>
  )
}

export default BMICalculator

