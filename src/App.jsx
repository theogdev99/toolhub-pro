import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import HomePage from './pages/HomePage'
import PngToJpgConverter from './pages/tools/PngToJpgConverter'
import WordCounter from './pages/tools/WordCounter'
import QRGenerator from './pages/tools/QRGenerator'
import PasswordGenerator from './pages/tools/PasswordGenerator'
import BMICalculator from './pages/tools/BMICalculator'
import './App.css'

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tools/png-to-jpg" element={<PngToJpgConverter />} />
            <Route path="/tools/word-counter" element={<WordCounter />} />
            <Route path="/tools/qr-generator" element={<QRGenerator />} />
            <Route path="/tools/password-generator" element={<PasswordGenerator />} />
            <Route path="/tools/bmi-calculator" element={<BMICalculator />} />
            {/* More tool routes will be added as needed */}
          </Routes>
        </div>
      </Router>
    </HelmetProvider>
  )
}

export default App
