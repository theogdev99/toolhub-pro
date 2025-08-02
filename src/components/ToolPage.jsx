import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import SEOHead from './SEOHead'
import AdBanner from './AdBanner'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Star, Share2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const ToolPage = ({ 
  title, 
  description, 
  icon: IconComponent, 
  children, 
  seoContent,
  relatedTools = [],
  canonicalUrl = '',
  keywords = ''
}) => {
  useEffect(() => {
    // Update page title
    document.title = `${title} - ToolHub Pro`
  }, [title])

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead
        title={title}
        description={description}
        keywords={keywords}
        canonicalUrl={canonicalUrl}
        toolName={title}
        toolCategory="Utility"
      />
      
      <Header />
      
      {/* Tool Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center mb-4">
            <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700 mr-4">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Tools
            </Link>
          </div>
          
          <div className="flex items-start justify-between">
            <div className="flex items-center">
              <div className="p-4 bg-blue-100 rounded-xl mr-6">
                <IconComponent className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
                <p className="text-lg text-gray-600">{description}</p>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Star className="h-4 w-4 mr-2" />
                Favorite
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tool Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Tool Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              {children}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Features */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ 100% Free to use</li>
                <li>✓ No registration required</li>
                <li>✓ Files processed locally</li>
                <li>✓ Fast and secure</li>
                <li>✓ Works on all devices</li>
              </ul>
            </div>

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Tools</h3>
                <div className="space-y-3">
                  {relatedTools.map((tool, index) => (
                    <Link
                      key={index}
                      to={tool.path}
                      className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <tool.icon className="h-5 w-5 text-blue-600 mr-3" />
                      <span className="text-sm font-medium text-gray-900">{tool.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Ad Space */}
            <AdBanner size="medium" />
          </div>
        </div>

        {/* SEO Content */}
        {seoContent && (
          <div className="mt-12 bg-white rounded-xl shadow-sm p-8">
            {seoContent}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default ToolPage

