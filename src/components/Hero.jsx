import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Zap, Shield, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Hero = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(searchQuery)
    }
  }

  const features = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Lightning Fast",
      description: "Process files instantly with our optimized tools"
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "100% Secure",
      description: "Your files are processed locally and never stored"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "No Registration",
      description: "Use all tools immediately without signing up"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const featureVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
            variants={itemVariants}
          >
            100+ Free Online Tools
            <motion.span 
              className="block text-blue-600"
              variants={itemVariants}
            >
              All in One Place
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Convert, edit, and optimize your files with our comprehensive collection of online tools. 
            No downloads, no registration required.
          </motion.p>

          {/* Hero Search Bar */}
          <motion.form 
            onSubmit={handleSearch} 
            className="max-w-2xl mx-auto mb-12"
            variants={itemVariants}
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search for any tool (e.g., PDF to Word, Image Compressor...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-32 py-4 text-lg border-2 border-gray-300 rounded-full focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
              <Search className="absolute left-4 top-4 h-6 w-6 text-gray-400" />
              <Button 
                type="submit"
                className="absolute right-2 top-2 px-6 py-2 rounded-full hover:scale-105 transition-transform"
              >
                Search
              </Button>
            </div>
          </motion.form>

          {/* Feature Cards */}
          <motion.div 
            className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                variants={featureVariants}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div 
                  className="text-blue-600 mb-4 flex justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

