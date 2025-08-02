import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ToolPage from '../../components/ToolPage'
import LoadingSpinner from '../../components/LoadingSpinner'
import { Button } from '@/components/ui/button'
import { Upload, Download, X, Image as ImageIcon, CheckCircle } from 'lucide-react'

const PngToJpgConverter = () => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [convertedImage, setConvertedImage] = useState(null)
  const [isConverting, setIsConverting] = useState(false)
  const [quality, setQuality] = useState(90)
  const fileInputRef = useRef(null)
  const canvasRef = useRef(null)

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file && file.type === 'image/png') {
      setSelectedFile(file)
      setConvertedImage(null)
    } else {
      alert('Please select a PNG file')
    }
  }

  const convertToJpg = () => {
    if (!selectedFile) return

    setIsConverting(true)
    const reader = new FileReader()
    
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        
        canvas.width = img.width
        canvas.height = img.height
        
        // Fill with white background (JPG doesn't support transparency)
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        
        // Draw the image
        ctx.drawImage(img, 0, 0)
        
        // Convert to JPG
        canvas.toBlob((blob) => {
          const url = URL.createObjectURL(blob)
          setConvertedImage({
            url,
            blob,
            filename: selectedFile.name.replace('.png', '.jpg')
          })
          setIsConverting(false)
        }, 'image/jpeg', quality / 100)
      }
      img.src = e.target.result
    }
    
    reader.readAsDataURL(selectedFile)
  }

  const downloadImage = () => {
    if (!convertedImage) return
    
    const link = document.createElement('a')
    link.href = convertedImage.url
    link.download = convertedImage.filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const resetTool = () => {
    setSelectedFile(null)
    setConvertedImage(null)
    setIsConverting(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const seoContent = (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Convert PNG to JPG Online - Free PNG to JPEG Converter
      </h2>
      <div className="prose prose-lg max-w-none text-gray-600">
        <p className="mb-4">
          Convert your PNG images to JPG format quickly and easily with our free online PNG to JPG converter. 
          This tool allows you to transform PNG files into JPEG format while maintaining excellent image quality. 
          Perfect for reducing file sizes and ensuring compatibility across all platforms and devices.
        </p>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Why Convert PNG to JPG?</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Smaller file sizes - JPG files are typically much smaller than PNG files</li>
          <li>Better web performance - Faster loading times for websites and applications</li>
          <li>Universal compatibility - JPG is supported by all devices and platforms</li>
          <li>Email-friendly - Easier to share via email due to smaller file sizes</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">How to Use Our PNG to JPG Converter</h3>
        <ol className="list-decimal pl-6 mb-4">
          <li>Click the "Choose File" button and select your PNG image</li>
          <li>Adjust the quality slider if needed (higher quality = larger file size)</li>
          <li>Click "Convert to JPG" to start the conversion process</li>
          <li>Download your converted JPG image instantly</li>
        </ol>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Features</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>100% free online PNG to JPG conversion</li>
          <li>No software installation required</li>
          <li>Adjustable quality settings</li>
          <li>Instant conversion and download</li>
          <li>Secure - files are processed locally in your browser</li>
          <li>No file size limits</li>
        </ul>
      </div>
    </div>
  )

  const relatedTools = [
    { name: 'JPG to PNG Converter', path: '/tools/jpg-to-png', icon: ImageIcon },
    { name: 'Image Compressor', path: '/tools/image-compressor', icon: ImageIcon },
    { name: 'Image Resizer', path: '/tools/image-resizer', icon: ImageIcon }
  ]

  return (
    <ToolPage
      title="PNG to JPG Converter"
      description="Convert PNG images to JPG format online for free"
      icon={ImageIcon}
      seoContent={seoContent}
      relatedTools={relatedTools}
      canonicalUrl="/tools/png-to-jpg"
      keywords="png to jpg, png to jpeg, image converter, png converter, jpeg converter, image format converter"
    >
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Convert PNG to JPG</h2>
        
        <AnimatePresence mode="wait">
          {/* File Upload Area */}
          {!selectedFile && !isConverting && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Choose PNG file to convert</h3>
                <p className="text-gray-600 mb-4">Select a PNG image from your device</p>
                <Button>Choose File</Button>
              </motion.div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".png,image/png"
                onChange={handleFileSelect}
                className="hidden"
              />
            </motion.div>
          )}

          {/* Selected File Info */}
          {selectedFile && !convertedImage && !isConverting && (
            <motion.div
              key="selected"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-blue-50 border border-blue-200 rounded-lg p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <motion.div
                    initial={{ rotate: -10 }}
                    animate={{ rotate: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ImageIcon className="h-8 w-8 text-blue-600 mr-3" />
                  </motion.div>
                  <div>
                    <p className="font-medium text-gray-900">{selectedFile.name}</p>
                    <p className="text-sm text-gray-600">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={resetTool}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Converting State */}
          {isConverting && (
            <motion.div
              key="converting"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center"
            >
              <LoadingSpinner size="lg" text="Converting your PNG to JPG..." />
            </motion.div>
          )}

          {/* Converted Image */}
          {convertedImage && (
            <motion.div
              key="converted"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="bg-green-50 border border-green-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.2 }}
                    >
                      <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
                    </motion.div>
                    <div>
                      <p className="font-medium text-gray-900">{convertedImage.filename}</p>
                      <p className="text-sm text-gray-600">Conversion completed!</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.3 }}
                className="flex space-x-4"
              >
                <Button onClick={downloadImage} className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Download className="h-4 w-4 mr-2" />
                  Download JPG
                </Button>
                <Button variant="outline" onClick={resetTool} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  Convert Another
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quality Slider */}
        {selectedFile && !convertedImage && !isConverting && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="space-y-2"
          >
            <label className="block text-sm font-medium text-gray-700">
              Quality: {quality}%
            </label>
            <input
              type="range"
              min="10"
              max="100"
              value={quality}
              onChange={(e) => setQuality(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Smaller file</span>
              <span>Better quality</span>
            </div>
          </motion.div>
        )}

        {/* Convert Button */}
        {selectedFile && !convertedImage && !isConverting && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Button 
              onClick={convertToJpg} 
              className="w-full"
              size="lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Convert to JPG
            </Button>
          </motion.div>
        )}

        {/* Hidden Canvas */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </ToolPage>
  )
}

export default PngToJpgConverter

