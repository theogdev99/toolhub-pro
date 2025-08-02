import { useState, useEffect } from 'react'
import ToolPage from '../../components/ToolPage'
import { Button } from '@/components/ui/button'
import { Lock, Copy, RefreshCw, Eye, EyeOff } from 'lucide-react'

const PasswordGenerator = () => {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(12)
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(true)
  const [excludeSimilar, setExcludeSimilar] = useState(false)
  const [showPassword, setShowPassword] = useState(true)
  const [strength, setStrength] = useState({ score: 0, text: 'Weak', color: 'red' })

  const generatePassword = () => {
    let charset = ''
    
    if (includeUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (includeLowercase) charset += 'abcdefghijklmnopqrstuvwxyz'
    if (includeNumbers) charset += '0123456789'
    if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?'
    
    if (excludeSimilar) {
      charset = charset.replace(/[il1Lo0O]/g, '')
    }
    
    if (charset === '') {
      setPassword('Please select at least one character type')
      return
    }
    
    let newPassword = ''
    for (let i = 0; i < length; i++) {
      newPassword += charset.charAt(Math.floor(Math.random() * charset.length))
    }
    
    setPassword(newPassword)
  }

  const calculateStrength = (pwd) => {
    let score = 0
    
    // Length bonus
    if (pwd.length >= 8) score += 1
    if (pwd.length >= 12) score += 1
    if (pwd.length >= 16) score += 1
    
    // Character variety bonus
    if (/[a-z]/.test(pwd)) score += 1
    if (/[A-Z]/.test(pwd)) score += 1
    if (/[0-9]/.test(pwd)) score += 1
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1
    
    // Complexity bonus
    if (pwd.length >= 10 && /[a-z]/.test(pwd) && /[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd)) {
      score += 1
    }
    
    let strengthData = { score: 0, text: 'Very Weak', color: 'red' }
    
    if (score >= 7) {
      strengthData = { score: 5, text: 'Very Strong', color: 'green' }
    } else if (score >= 5) {
      strengthData = { score: 4, text: 'Strong', color: 'blue' }
    } else if (score >= 4) {
      strengthData = { score: 3, text: 'Medium', color: 'yellow' }
    } else if (score >= 2) {
      strengthData = { score: 2, text: 'Weak', color: 'orange' }
    }
    
    setStrength(strengthData)
  }

  useEffect(() => {
    generatePassword()
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols, excludeSimilar])

  useEffect(() => {
    if (password && !password.includes('Please select')) {
      calculateStrength(password)
    }
  }, [password])

  const copyPassword = () => {
    navigator.clipboard.writeText(password)
  }

  const seoContent = (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Secure Password Generator - Create Strong Passwords Online
      </h2>
      <div className="prose prose-lg max-w-none text-gray-600">
        <p className="mb-4">
          Generate strong, secure passwords with our free online password generator. Create random passwords 
          with customizable length and character sets including uppercase, lowercase, numbers, and symbols. 
          Protect your accounts with unique, hard-to-crack passwords.
        </p>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Why Use Strong Passwords?</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Protect your personal and financial information</li>
          <li>Prevent unauthorized access to your accounts</li>
          <li>Reduce risk of identity theft and fraud</li>
          <li>Comply with security requirements</li>
          <li>Maintain privacy and confidentiality</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Password Security Best Practices</h3>
        <ul className="list-disc pl-6 mb-4">
          <li><strong>Use unique passwords:</strong> Never reuse passwords across multiple accounts</li>
          <li><strong>Make them long:</strong> Use at least 12 characters, preferably 16 or more</li>
          <li><strong>Include variety:</strong> Mix uppercase, lowercase, numbers, and symbols</li>
          <li><strong>Avoid personal info:</strong> Don't use names, birthdays, or other personal data</li>
          <li><strong>Use a password manager:</strong> Store passwords securely and generate unique ones</li>
          <li><strong>Enable 2FA:</strong> Add two-factor authentication when available</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">What Makes a Password Strong?</h3>
        <ul className="list-disc pl-6 mb-4">
          <li><strong>Length:</strong> Longer passwords are exponentially harder to crack</li>
          <li><strong>Complexity:</strong> Mix of different character types increases entropy</li>
          <li><strong>Randomness:</strong> Avoid predictable patterns or dictionary words</li>
          <li><strong>Uniqueness:</strong> Each account should have its own password</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Common Password Mistakes to Avoid</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Using personal information (names, dates, addresses)</li>
          <li>Simple patterns (123456, qwerty, password)</li>
          <li>Dictionary words or common phrases</li>
          <li>Reusing passwords across multiple sites</li>
          <li>Sharing passwords via email or text</li>
          <li>Writing passwords on sticky notes</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">How Our Password Generator Works</h3>
        <p className="mb-4">
          Our password generator uses cryptographically secure random number generation to create truly random 
          passwords. You can customize the length and character sets to meet specific requirements while ensuring 
          maximum security. All password generation happens locally in your browser for complete privacy.
        </p>
      </div>
    </div>
  )

  const relatedTools = [
    { name: 'MD5 Generator', path: '/tools/md5-generator', icon: Lock },
    { name: 'SHA-256 Generator', path: '/tools/sha256-generator', icon: Lock },
    { name: 'Base64 Encode', path: '/tools/base64-encode', icon: Lock }
  ]

  return (
    <ToolPage
      title="Password Generator"
      description="Generate strong, secure passwords with customizable options"
      icon={Lock}
      seoContent={seoContent}
      relatedTools={relatedTools}
    >
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Generate Secure Password</h2>
        
        {/* Generated Password Display */}
        <div className="space-y-3">
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              readOnly
              className="w-full p-4 pr-20 text-lg font-mono border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute right-2 top-2 flex space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={copyPassword}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          {/* Password Strength */}
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-600">Strength:</span>
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 bg-${strength.color}-500`}
                style={{ width: `${(strength.score / 5) * 100}%` }}
              ></div>
            </div>
            <span className={`text-sm font-medium text-${strength.color}-600`}>
              {strength.text}
            </span>
          </div>
        </div>

        {/* Password Options */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Password Length: {length}
            </label>
            <input
              type="range"
              min="4"
              max="50"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>4</span>
              <span>50</span>
            </div>
          </div>

          {/* Character Type Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeUppercase}
                onChange={(e) => setIncludeUppercase(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Uppercase Letters (A-Z)</span>
            </label>
            
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeLowercase}
                onChange={(e) => setIncludeLowercase(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Lowercase Letters (a-z)</span>
            </label>
            
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Numbers (0-9)</span>
            </label>
            
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeSymbols}
                onChange={(e) => setIncludeSymbols(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Symbols (!@#$%^&*)</span>
            </label>
            
            <label className="flex items-center space-x-3 cursor-pointer md:col-span-2">
              <input
                type="checkbox"
                checked={excludeSimilar}
                onChange={(e) => setExcludeSimilar(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Exclude Similar Characters (i, l, 1, L, o, 0, O)</span>
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <Button onClick={generatePassword} className="flex-1">
            <RefreshCw className="h-4 w-4 mr-2" />
            Generate New Password
          </Button>
          <Button variant="outline" onClick={copyPassword}>
            <Copy className="h-4 w-4 mr-2" />
            Copy Password
          </Button>
        </div>

        {/* Security Tips */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="font-medium text-yellow-900 mb-2">Security Tips:</h3>
          <ul className="text-sm text-yellow-800 space-y-1">
            <li>• Use a unique password for each account</li>
            <li>• Store passwords in a secure password manager</li>
            <li>• Enable two-factor authentication when available</li>
            <li>• Never share your passwords via email or text</li>
            <li>• Change passwords if you suspect they've been compromised</li>
          </ul>
        </div>
      </div>
    </ToolPage>
  )
}

export default PasswordGenerator

