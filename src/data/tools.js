import { 
  Image, 
  Video, 
  Music, 
  FileText, 
  Type, 
  Calculator,
  Globe,
  Palette,
  QrCode,
  Download,
  Upload,
  Scissors,
  RotateCw,
  Maximize,
  Minimize,
  Lock,
  Unlock,
  Hash,
  Eye,
  Clock,
  MapPin
} from 'lucide-react'

export const toolsData = {
  'Image Tools': [
    { name: 'PNG to JPG Converter', icon: Image, path: '/tools/png-to-jpg', description: 'Convert PNG images to JPG format' },
    { name: 'JPG to PNG Converter', icon: Image, path: '/tools/jpg-to-png', description: 'Convert JPG images to PNG format' },
    { name: 'WEBP to JPG Converter', icon: Image, path: '/tools/webp-to-jpg', description: 'Convert WEBP images to JPG format' },
    { name: 'JPG to WEBP Converter', icon: Image, path: '/tools/jpg-to-webp', description: 'Convert JPG images to WEBP format' },
    { name: 'Image Compressor', icon: Minimize, path: '/tools/image-compressor', description: 'Reduce image file size without quality loss' },
    { name: 'Image Resizer', icon: Maximize, path: '/tools/image-resizer', description: 'Resize images to custom dimensions' },
    { name: 'Image Cropper', icon: Scissors, path: '/tools/image-cropper', description: 'Crop images to desired size and shape' },
    { name: 'Meme Generator', icon: Type, path: '/tools/meme-generator', description: 'Create memes with custom text' },
    { name: 'Color Palette Generator', icon: Palette, path: '/tools/color-palette', description: 'Generate color palettes from images' },
    { name: 'Favicon Generator', icon: Globe, path: '/tools/favicon-generator', description: 'Create favicons for websites' },
    { name: 'QR Code Generator', icon: QrCode, path: '/tools/qr-generator', description: 'Generate QR codes for text or URLs' },
    { name: 'ICO to PNG', icon: Image, path: '/tools/ico-to-png', description: 'Convert ICO files to PNG format' },
    { name: 'PNG to ICO', icon: Image, path: '/tools/png-to-ico', description: 'Convert PNG files to ICO format' },
    { name: 'BMP to JPG', icon: Image, path: '/tools/bmp-to-jpg', description: 'Convert BMP images to JPG format' },
    { name: 'JPG to BMP', icon: Image, path: '/tools/jpg-to-bmp', description: 'Convert JPG images to BMP format' },
    { name: 'GIF to PNG', icon: Image, path: '/tools/gif-to-png', description: 'Convert GIF images to PNG format' },
    { name: 'PNG to GIF', icon: Image, path: '/tools/png-to-gif', description: 'Convert PNG images to GIF format' },
    { name: 'SVG to PNG', icon: Image, path: '/tools/svg-to-png', description: 'Convert SVG images to PNG format' },
    { name: 'PNG to SVG', icon: Image, path: '/tools/png-to-svg', description: 'Convert PNG images to SVG format' },
    { name: 'HEIC to JPG', icon: Image, path: '/tools/heic-to-jpg', description: 'Convert HEIC images to JPG format' }
  ],
  'Video Tools': [
    { name: 'Video to MP4 Converter', icon: Video, path: '/tools/video-to-mp4', description: 'Convert videos to MP4 format' },
    { name: 'Video to WEBM Converter', icon: Video, path: '/tools/video-to-webm', description: 'Convert videos to WEBM format' },
    { name: 'Video to GIF Converter', icon: Video, path: '/tools/video-to-gif', description: 'Convert videos to animated GIF' },
    { name: 'Video Compressor', icon: Minimize, path: '/tools/video-compressor', description: 'Reduce video file size' },
    { name: 'Video to MP3 Converter', icon: Music, path: '/tools/video-to-mp3', description: 'Extract audio from videos' },
    { name: 'YouTube to MP4 Downloader', icon: Download, path: '/tools/youtube-to-mp4', description: 'Download YouTube videos as MP4' },
    { name: 'YouTube to MP3 Downloader', icon: Download, path: '/tools/youtube-to-mp3', description: 'Download YouTube videos as MP3' },
    { name: 'Facebook Video Downloader', icon: Download, path: '/tools/facebook-downloader', description: 'Download Facebook videos' },
    { name: 'Instagram Video Downloader', icon: Download, path: '/tools/instagram-downloader', description: 'Download Instagram videos' },
    { name: 'TikTok Video Downloader', icon: Download, path: '/tools/tiktok-downloader', description: 'Download TikTok videos' }
  ],
  'Audio Tools': [
    { name: 'MP3 to WAV Converter', icon: Music, path: '/tools/mp3-to-wav', description: 'Convert MP3 audio to WAV format' },
    { name: 'WAV to MP3 Converter', icon: Music, path: '/tools/wav-to-mp3', description: 'Convert WAV audio to MP3 format' },
    { name: 'Audio Trimmer', icon: Scissors, path: '/tools/audio-trimmer', description: 'Trim and cut audio files' },
    { name: 'Audio Joiner', icon: Upload, path: '/tools/audio-joiner', description: 'Join multiple audio files' },
    { name: 'Pitch Changer', icon: Music, path: '/tools/pitch-changer', description: 'Change audio pitch and speed' },
    { name: 'Volume Changer', icon: Music, path: '/tools/volume-changer', description: 'Adjust audio volume levels' }
  ],
  'PDF Tools': [
    { name: 'PDF to Word Converter', icon: FileText, path: '/tools/pdf-to-word', description: 'Convert PDF to Word documents' },
    { name: 'Word to PDF Converter', icon: FileText, path: '/tools/word-to-pdf', description: 'Convert Word to PDF documents' },
    { name: 'PDF to JPG Converter', icon: FileText, path: '/tools/pdf-to-jpg', description: 'Convert PDF pages to JPG images' },
    { name: 'JPG to PDF Converter', icon: FileText, path: '/tools/jpg-to-pdf', description: 'Convert JPG images to PDF' },
    { name: 'PDF to PNG Converter', icon: FileText, path: '/tools/pdf-to-png', description: 'Convert PDF pages to PNG images' },
    { name: 'PNG to PDF Converter', icon: FileText, path: '/tools/png-to-pdf', description: 'Convert PNG images to PDF' },
    { name: 'PDF to Excel Converter', icon: FileText, path: '/tools/pdf-to-excel', description: 'Convert PDF to Excel spreadsheets' },
    { name: 'Excel to PDF Converter', icon: FileText, path: '/tools/excel-to-pdf', description: 'Convert Excel to PDF documents' },
    { name: 'PDF to PPT Converter', icon: FileText, path: '/tools/pdf-to-ppt', description: 'Convert PDF to PowerPoint' },
    { name: 'PPT to PDF Converter', icon: FileText, path: '/tools/ppt-to-pdf', description: 'Convert PowerPoint to PDF' },
    { name: 'Merge PDF', icon: Upload, path: '/tools/merge-pdf', description: 'Combine multiple PDF files' },
    { name: 'Split PDF', icon: Scissors, path: '/tools/split-pdf', description: 'Split PDF into separate pages' },
    { name: 'Compress PDF', icon: Minimize, path: '/tools/compress-pdf', description: 'Reduce PDF file size' },
    { name: 'Unlock PDF', icon: Unlock, path: '/tools/unlock-pdf', description: 'Remove password from PDF' },
    { name: 'Protect PDF', icon: Lock, path: '/tools/protect-pdf', description: 'Add password to PDF' },
    { name: 'Add Page Numbers to PDF', icon: Hash, path: '/tools/pdf-page-numbers', description: 'Add page numbers to PDF' },
    { name: 'Rotate PDF', icon: RotateCw, path: '/tools/rotate-pdf', description: 'Rotate PDF pages' }
  ],
  'Text Tools': [
    { name: 'Word Counter', icon: Type, path: '/tools/word-counter', description: 'Count words and characters in text' },
    { name: 'Character Counter', icon: Type, path: '/tools/character-counter', description: 'Count characters in text' },
    { name: 'Lorem Ipsum Generator', icon: Type, path: '/tools/lorem-ipsum', description: 'Generate placeholder text' },
    { name: 'Case Converter', icon: Type, path: '/tools/case-converter', description: 'Convert text case (upper, lower, title)' },
    { name: 'Text to Slug Converter', icon: Type, path: '/tools/text-to-slug', description: 'Convert text to URL-friendly slugs' },
    { name: 'Password Generator', icon: Lock, path: '/tools/password-generator', description: 'Generate secure passwords' },
    { name: 'MD5 Generator', icon: Hash, path: '/tools/md5-generator', description: 'Generate MD5 hash from text' },
    { name: 'SHA-1 Generator', icon: Hash, path: '/tools/sha1-generator', description: 'Generate SHA-1 hash from text' },
    { name: 'SHA-256 Generator', icon: Hash, path: '/tools/sha256-generator', description: 'Generate SHA-256 hash from text' },
    { name: 'Base64 Encode', icon: Type, path: '/tools/base64-encode', description: 'Encode text to Base64' },
    { name: 'Base64 Decode', icon: Type, path: '/tools/base64-decode', description: 'Decode Base64 to text' },
    { name: 'URL Encode', icon: Globe, path: '/tools/url-encode', description: 'Encode text for URLs' },
    { name: 'URL Decode', icon: Globe, path: '/tools/url-decode', description: 'Decode URL-encoded text' },
    { name: 'HTML Minifier', icon: Type, path: '/tools/html-minifier', description: 'Minify HTML code' },
    { name: 'CSS Minifier', icon: Type, path: '/tools/css-minifier', description: 'Minify CSS code' },
    { name: 'JavaScript Minifier', icon: Type, path: '/tools/js-minifier', description: 'Minify JavaScript code' },
    { name: 'JSON Formatter', icon: Type, path: '/tools/json-formatter', description: 'Format and validate JSON' },
    { name: 'SQL Formatter', icon: Type, path: '/tools/sql-formatter', description: 'Format SQL queries' },
    { name: 'XML Formatter', icon: Type, path: '/tools/xml-formatter', description: 'Format XML documents' },
    { name: 'Text Repeater', icon: Type, path: '/tools/text-repeater', description: 'Repeat text multiple times' },
    { name: 'Reverse Text', icon: Type, path: '/tools/reverse-text', description: 'Reverse text characters' },
    { name: 'Upside Down Text', icon: Type, path: '/tools/upside-down-text', description: 'Flip text upside down' },
    { name: 'Binary to Text', icon: Type, path: '/tools/binary-to-text', description: 'Convert binary to text' },
    { name: 'Text to Binary', icon: Type, path: '/tools/text-to-binary', description: 'Convert text to binary' },
    { name: 'Hex to Text', icon: Type, path: '/tools/hex-to-text', description: 'Convert hexadecimal to text' },
    { name: 'Text to Hex', icon: Type, path: '/tools/text-to-hex', description: 'Convert text to hexadecimal' }
  ],
  'Calculators': [
    { name: 'Age Calculator', icon: Calculator, path: '/tools/age-calculator', description: 'Calculate age from birth date' },
    { name: 'Percentage Calculator', icon: Calculator, path: '/tools/percentage-calculator', description: 'Calculate percentages' },
    { name: 'Sales Tax Calculator', icon: Calculator, path: '/tools/sales-tax-calculator', description: 'Calculate sales tax amounts' },
    { name: 'Discount Calculator', icon: Calculator, path: '/tools/discount-calculator', description: 'Calculate discounts and savings' },
    { name: 'Loan Calculator', icon: Calculator, path: '/tools/loan-calculator', description: 'Calculate loan payments' },
    { name: 'BMI Calculator', icon: Calculator, path: '/tools/bmi-calculator', description: 'Calculate Body Mass Index' },
    { name: 'Pace Calculator', icon: Calculator, path: '/tools/pace-calculator', description: 'Calculate running pace' },
    { name: 'GPA Calculator', icon: Calculator, path: '/tools/gpa-calculator', description: 'Calculate Grade Point Average' },
    { name: 'Fuel Cost Calculator', icon: Calculator, path: '/tools/fuel-calculator', description: 'Calculate fuel costs for trips' },
    { name: 'Time Zone Converter', icon: Clock, path: '/tools/timezone-converter', description: 'Convert between time zones' }
  ],
  'Other Tools': [
    { name: 'What is my IP Address?', icon: Globe, path: '/tools/my-ip', description: 'Check your IP address' },
    { name: 'IP Address Lookup', icon: Eye, path: '/tools/ip-lookup', description: 'Get information about IP addresses' },
    { name: 'Domain Whois', icon: Globe, path: '/tools/whois', description: 'Get domain registration information' },
    { name: 'DNS Lookup', icon: Globe, path: '/tools/dns-lookup', description: 'Lookup DNS records' },
    { name: 'Color Converter', icon: Palette, path: '/tools/color-converter', description: 'Convert between color formats' },
    { name: 'Unit Converter', icon: Calculator, path: '/tools/unit-converter', description: 'Convert between units' },
    { name: 'Time Converter', icon: Clock, path: '/tools/time-converter', description: 'Convert time formats' },
    { name: 'Stopwatch', icon: Clock, path: '/tools/stopwatch', description: 'Online stopwatch timer' },
    { name: 'Countdown Timer', icon: Clock, path: '/tools/countdown', description: 'Set countdown timers' },
    { name: 'Random Number Generator', icon: Hash, path: '/tools/random-number', description: 'Generate random numbers' },
    { name: 'Website Screenshot', icon: Eye, path: '/tools/screenshot', description: 'Take website screenshots' },
    { name: 'Source Code Downloader', icon: Download, path: '/tools/source-downloader', description: 'Download website source code' },
    { name: 'Robots.txt Generator', icon: Globe, path: '/tools/robots-generator', description: 'Generate robots.txt files' },
    { name: 'Sitemap.xml Generator', icon: Globe, path: '/tools/sitemap-generator', description: 'Generate XML sitemaps' },
    { name: 'Meta Tag Generator', icon: Globe, path: '/tools/meta-generator', description: 'Generate HTML meta tags' }
  ]
}

export const getAllTools = () => {
  const allTools = []
  Object.keys(toolsData).forEach(category => {
    toolsData[category].forEach(tool => {
      allTools.push({ ...tool, category })
    })
  })
  return allTools
}

