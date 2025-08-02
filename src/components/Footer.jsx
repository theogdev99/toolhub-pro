import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const toolCategories = [
    { name: 'Image Tools', path: '#image-tools' },
    { name: 'Video Tools', path: '#video-tools' },
    { name: 'Audio Tools', path: '#audio-tools' },
    { name: 'PDF Tools', path: '#pdf-tools' },
    { name: 'Text Tools', path: '#text-tools' },
    { name: 'Calculators', path: '#calculators' }
  ]

  const popularTools = [
    { name: 'PDF to Word', path: '/tools/pdf-to-word' },
    { name: 'Image Compressor', path: '/tools/image-compressor' },
    { name: 'QR Code Generator', path: '/tools/qr-generator' },
    { name: 'Password Generator', path: '/tools/password-generator' },
    { name: 'YouTube Downloader', path: '/tools/youtube-to-mp4' },
    { name: 'Word Counter', path: '/tools/word-counter' }
  ]

  const company = [
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Blog', path: '/blog' },
    { name: 'Help Center', path: '/help' }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">ToolHub Pro</h3>
            <p className="text-gray-300 mb-6">
              Your one-stop destination for 100+ free online tools. Convert, edit, and optimize your files with ease.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="mailto:contact@toolhubpro.top" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Tool Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Tool Categories</h4>
            <ul className="space-y-2">
              {toolCategories.map((category) => (
                <li key={category.name}>
                  <a 
                    href={category.path}
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Popular Tools</h4>
            <ul className="space-y-2">
              {popularTools.map((tool) => (
                <li key={tool.name}>
                  <Link 
                    to={tool.path}
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.path}
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} ToolHub Pro. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Made with ❤️ for the community
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

