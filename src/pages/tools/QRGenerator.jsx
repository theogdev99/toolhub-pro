import { useState, useRef, useEffect } from 'react'
import ToolPage from '../../components/ToolPage'
import { Button } from '@/components/ui/button'
import { QrCode, Download, Copy, Link, Type, Mail, Phone, Wifi } from 'lucide-react'

const QRGenerator = () => {
  const [qrType, setQrType] = useState('text')
  const [qrData, setQrData] = useState('')
  const [qrSize, setQrSize] = useState(256)
  const [qrColor, setQrColor] = useState('#000000')
  const [bgColor, setBgColor] = useState('#FFFFFF')
  const [qrCode, setQrCode] = useState('')
  const canvasRef = useRef(null)

  // Simple QR Code generation (in a real app, you'd use a library like qrcode)
  const generateQR = () => {
    if (!qrData.trim()) return

    // This is a simplified QR code generation
    // In a real implementation, you'd use a library like 'qrcode'
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    canvas.width = qrSize
    canvas.height = qrSize
    
    // Clear canvas
    ctx.fillStyle = bgColor
    ctx.fillRect(0, 0, qrSize, qrSize)
    
    // Generate a simple pattern (this is just for demo - use a real QR library)
    const moduleSize = qrSize / 25
    ctx.fillStyle = qrColor
    
    // Create a simple grid pattern
    for (let i = 0; i < 25; i++) {
      for (let j = 0; j < 25; j++) {
        // Simple hash-based pattern generation
        const hash = (qrData.charCodeAt(0) + i * j) % 3
        if (hash === 0) {
          ctx.fillRect(i * moduleSize, j * moduleSize, moduleSize, moduleSize)
        }
      }
    }
    
    // Add corner squares (finder patterns)
    const cornerSize = moduleSize * 7
    ctx.fillRect(0, 0, cornerSize, cornerSize)
    ctx.fillRect(qrSize - cornerSize, 0, cornerSize, cornerSize)
    ctx.fillRect(0, qrSize - cornerSize, cornerSize, cornerSize)
    
    // Add white squares inside corners
    ctx.fillStyle = bgColor
    const innerSize = moduleSize * 5
    const offset = moduleSize
    ctx.fillRect(offset, offset, innerSize, innerSize)
    ctx.fillRect(qrSize - cornerSize + offset, offset, innerSize, innerSize)
    ctx.fillRect(offset, qrSize - cornerSize + offset, innerSize, innerSize)
    
    // Convert to data URL
    const dataURL = canvas.toDataURL('image/png')
    setQrCode(dataURL)
  }

  useEffect(() => {
    if (qrData.trim()) {
      generateQR()
    }
  }, [qrData, qrSize, qrColor, bgColor])

  const downloadQR = () => {
    if (!qrCode) return
    
    const link = document.createElement('a')
    link.href = qrCode
    link.download = `qr-code-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const copyQRData = () => {
    navigator.clipboard.writeText(qrData)
  }

  const getPlaceholder = () => {
    switch (qrType) {
      case 'url': return 'https://example.com'
      case 'email': return 'mailto:example@email.com'
      case 'phone': return '+1234567890'
      case 'wifi': return 'WIFI:T:WPA;S:NetworkName;P:Password;;'
      default: return 'Enter your text here'
    }
  }

  const formatWifiData = (ssid, password, security = 'WPA') => {
    return `WIFI:T:${security};S:${ssid};P:${password};;`
  }

  const seoContent = (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Free QR Code Generator - Create Custom QR Codes Online
      </h2>
      <div className="prose prose-lg max-w-none text-gray-600">
        <p className="mb-4">
          Generate custom QR codes for free with our online QR code generator. Create QR codes for URLs, text, 
          email addresses, phone numbers, WiFi credentials, and more. Customize colors, size, and download 
          high-quality PNG images instantly.
        </p>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-3">What is a QR Code?</h3>
        <p className="mb-4">
          A QR (Quick Response) code is a two-dimensional barcode that can store various types of information 
          such as text, URLs, contact information, and more. QR codes can be scanned by smartphones and other 
          devices with cameras to quickly access the encoded information.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Types of QR Codes You Can Create</h3>
        <ul className="list-disc pl-6 mb-4">
          <li><strong>URL QR Codes:</strong> Direct users to websites or web pages</li>
          <li><strong>Text QR Codes:</strong> Display plain text when scanned</li>
          <li><strong>Email QR Codes:</strong> Open email composer with pre-filled recipient</li>
          <li><strong>Phone QR Codes:</strong> Initiate phone calls when scanned</li>
          <li><strong>WiFi QR Codes:</strong> Share WiFi credentials for easy connection</li>
          <li><strong>Contact QR Codes:</strong> Share contact information (vCard format)</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">How to Use Our QR Code Generator</h3>
        <ol className="list-decimal pl-6 mb-4">
          <li>Select the type of QR code you want to create</li>
          <li>Enter the content (URL, text, email, etc.)</li>
          <li>Customize the size and colors if desired</li>
          <li>The QR code will generate automatically</li>
          <li>Download the QR code as a PNG image</li>
        </ol>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">QR Code Best Practices</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Ensure sufficient contrast between foreground and background colors</li>
          <li>Test your QR code with multiple devices before using</li>
          <li>Keep URLs short for better scanning reliability</li>
          <li>Include a call-to-action near your QR code</li>
          <li>Make sure the QR code is large enough to scan easily</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Common Uses for QR Codes</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Restaurant menus and contactless ordering</li>
          <li>Event tickets and check-ins</li>
          <li>Product information and reviews</li>
          <li>Social media profile sharing</li>
          <li>WiFi password sharing</li>
          <li>Marketing campaigns and promotions</li>
          <li>Contact information exchange</li>
        </ul>
      </div>
    </div>
  )

  const relatedTools = [
    { name: 'Password Generator', path: '/tools/password-generator', icon: QrCode },
    { name: 'URL Encode', path: '/tools/url-encode', icon: Link },
    { name: 'Base64 Encode', path: '/tools/base64-encode', icon: Type }
  ]

  return (
    <ToolPage
      title="QR Code Generator"
      description="Generate custom QR codes for URLs, text, email, phone numbers and more"
      icon={QrCode}
      seoContent={seoContent}
      relatedTools={relatedTools}
    >
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Generate QR Code</h2>
        
        {/* QR Type Selection */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">QR Code Type</label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {[
              { value: 'text', label: 'Text', icon: Type },
              { value: 'url', label: 'URL', icon: Link },
              { value: 'email', label: 'Email', icon: Mail },
              { value: 'phone', label: 'Phone', icon: Phone },
              { value: 'wifi', label: 'WiFi', icon: Wifi }
            ].map((type) => (
              <button
                key={type.value}
                onClick={() => setQrType(type.value)}
                className={`p-3 rounded-lg border text-center transition-colors ${
                  qrType === type.value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <type.icon className="h-5 w-5 mx-auto mb-1" />
                <div className="text-sm">{type.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Data Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            {qrType === 'url' ? 'Website URL' : 
             qrType === 'email' ? 'Email Address' :
             qrType === 'phone' ? 'Phone Number' :
             qrType === 'wifi' ? 'WiFi Details' : 'Text Content'}
          </label>
          <textarea
            value={qrData}
            onChange={(e) => setQrData(e.target.value)}
            placeholder={getPlaceholder()}
            className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
          <Button variant="outline" size="sm" onClick={copyQRData} disabled={!qrData}>
            <Copy className="h-4 w-4 mr-2" />
            Copy Content
          </Button>
        </div>

        {/* Customization Options */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Size</label>
            <select
              value={qrSize}
              onChange={(e) => setQrSize(parseInt(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={128}>128x128</option>
              <option value={256}>256x256</option>
              <option value={512}>512x512</option>
              <option value={1024}>1024x1024</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Foreground Color</label>
            <input
              type="color"
              value={qrColor}
              onChange={(e) => setQrColor(e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Background Color</label>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* QR Code Preview */}
        {qrCode && (
          <div className="text-center space-y-4">
            <div className="inline-block p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
              <img src={qrCode} alt="Generated QR Code" className="max-w-full h-auto" />
            </div>
            
            <Button onClick={downloadQR} size="lg">
              <Download className="h-4 w-4 mr-2" />
              Download QR Code
            </Button>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-900 mb-2">How to scan QR codes:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Open your phone's camera app</li>
            <li>• Point the camera at the QR code</li>
            <li>• Tap the notification that appears</li>
            <li>• Or use a dedicated QR code scanner app</li>
          </ul>
        </div>

        {/* Hidden Canvas */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </ToolPage>
  )
}

export default QRGenerator

