import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { toolsData, getAllTools } from '../data/tools'
import { Button } from '@/components/ui/button'

const ToolGrid = ({ searchQuery = '' }) => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const allTools = getAllTools()

  const filteredTools = useMemo(() => {
    let tools = allTools

    // Filter by category
    if (selectedCategory !== 'All') {
      tools = tools.filter(tool => tool.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      tools = tools.filter(tool => 
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query)
      )
    }

    return tools
  }, [allTools, selectedCategory, searchQuery])

  const categories = ['All', ...Object.keys(toolsData)]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  }

  const categoryVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose from 100+ Tools
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            All tools are completely free, work in your browser, and require no registration.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {categories.map((category, index) => (
            <motion.div key={category} variants={categoryVariants}>
              <Button
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="mb-2 hover:scale-105 transition-transform"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Search Results Info */}
        {searchQuery && (
          <motion.div 
            className="text-center mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-gray-600">
              Found {filteredTools.length} tools matching "{searchQuery}"
            </p>
          </motion.div>
        )}

        {/* Tools Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={`${selectedCategory}-${searchQuery}`} // Re-animate when filters change
        >
          {filteredTools.map((tool, index) => {
            const IconComponent = tool.icon
            return (
              <motion.div
                key={`${tool.path}-${index}`}
                variants={itemVariants}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to={tool.path}
                  className="block bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group"
                >
                  <div className="flex items-center mb-4">
                    <motion.div 
                      className="p-3 bg-blue-100 rounded-lg mr-4 group-hover:bg-blue-200 transition-colors"
                      whileHover={{ rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <IconComponent className="h-6 w-6 text-blue-600" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-sm leading-tight group-hover:text-blue-600 transition-colors">
                        {tool.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">
                    {tool.description}
                  </p>
                  <div className="mt-4">
                    <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      {tool.category}
                    </span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>

        {/* No Results */}
        {filteredTools.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-gray-500 text-lg mb-4">
              No tools found matching your criteria.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory('All')
              }}
              className="hover:scale-105 transition-transform"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Show All Tools
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default ToolGrid

