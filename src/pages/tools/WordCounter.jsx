import { useState, useEffect } from 'react'
import ToolPage from '../../components/ToolPage'
import { Type, Copy, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const WordCounter = () => {
  const [text, setText] = useState('')
  const [stats, setStats] = useState({
    characters: 0,
    charactersNoSpaces: 0,
    words: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: 0
  })

  useEffect(() => {
    calculateStats(text)
  }, [text])

  const calculateStats = (inputText) => {
    const characters = inputText.length
    const charactersNoSpaces = inputText.replace(/\s/g, '').length
    
    // Words count
    const words = inputText.trim() === '' ? 0 : inputText.trim().split(/\s+/).length
    
    // Sentences count
    const sentences = inputText.trim() === '' ? 0 : inputText.split(/[.!?]+/).filter(s => s.trim().length > 0).length
    
    // Paragraphs count
    const paragraphs = inputText.trim() === '' ? 0 : inputText.split(/\n\s*\n/).filter(p => p.trim().length > 0).length
    
    // Reading time (average 200 words per minute)
    const readingTime = Math.ceil(words / 200)

    setStats({
      characters,
      charactersNoSpaces,
      words,
      sentences,
      paragraphs,
      readingTime
    })
  }

  const clearText = () => {
    setText('')
  }

  const copyText = () => {
    navigator.clipboard.writeText(text)
  }

  const seoContent = (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Free Online Word Counter Tool - Count Words, Characters & More
      </h2>
      <div className="prose prose-lg max-w-none text-gray-600">
        <p className="mb-4">
          Our free online word counter tool helps you count words, characters, sentences, and paragraphs in your text. 
          Perfect for writers, students, bloggers, and anyone who needs to track text statistics for essays, articles, 
          social media posts, or any written content.
        </p>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Features of Our Word Counter</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Real-time word and character counting</li>
          <li>Character count with and without spaces</li>
          <li>Sentence and paragraph counting</li>
          <li>Reading time estimation</li>
          <li>No character or word limits</li>
          <li>Works instantly as you type</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Why Use a Word Counter?</h3>
        <ul className="list-disc pl-6 mb-4">
          <li><strong>Academic Writing:</strong> Meet essay and assignment word requirements</li>
          <li><strong>Social Media:</strong> Stay within character limits for Twitter, Facebook, Instagram</li>
          <li><strong>SEO Content:</strong> Optimize blog posts and articles for search engines</li>
          <li><strong>Professional Writing:</strong> Track progress on articles, reports, and documents</li>
          <li><strong>Creative Writing:</strong> Monitor story length and pacing</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">How to Use the Word Counter</h3>
        <ol className="list-decimal pl-6 mb-4">
          <li>Type or paste your text into the text area</li>
          <li>Watch the statistics update in real-time</li>
          <li>View word count, character count, sentences, and paragraphs</li>
          <li>Check the estimated reading time for your content</li>
          <li>Use the copy or clear buttons as needed</li>
        </ol>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">Character Limits for Popular Platforms</h3>
        <ul className="list-disc pl-6 mb-4">
          <li><strong>Twitter:</strong> 280 characters per tweet</li>
          <li><strong>Facebook Post:</strong> 63,206 characters (but 40-80 characters recommended)</li>
          <li><strong>Instagram Caption:</strong> 2,200 characters</li>
          <li><strong>LinkedIn Post:</strong> 3,000 characters</li>
          <li><strong>Meta Description:</strong> 150-160 characters</li>
          <li><strong>Title Tag:</strong> 50-60 characters</li>
        </ul>
      </div>
    </div>
  )

  const relatedTools = [
    { name: 'Character Counter', path: '/tools/character-counter', icon: Type },
    { name: 'Case Converter', path: '/tools/case-converter', icon: Type },
    { name: 'Text to Slug Converter', path: '/tools/text-to-slug', icon: Type }
  ]

  return (
    <ToolPage
      title="Word Counter"
      description="Count words, characters, sentences and paragraphs in your text"
      icon={Type}
      seoContent={seoContent}
      relatedTools={relatedTools}
      canonicalUrl="/tools/word-counter"
      keywords="word counter, character counter, text counter, word count tool, character count, sentence counter, paragraph counter, reading time calculator"
    >
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Word & Character Counter</h2>
        
        {/* Text Input Area */}
        <div className="space-y-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here to count words, characters, sentences, and paragraphs..."
            className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
          
          <div className="flex space-x-2">
            <Button variant="outline" onClick={copyText} disabled={!text}>
              <Copy className="h-4 w-4 mr-2" />
              Copy Text
            </Button>
            <Button variant="outline" onClick={clearText} disabled={!text}>
              <Trash2 className="h-4 w-4 mr-2" />
              Clear Text
            </Button>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.words}</div>
            <div className="text-sm text-gray-600">Words</div>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-green-600">{stats.characters}</div>
            <div className="text-sm text-gray-600">Characters</div>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.charactersNoSpaces}</div>
            <div className="text-sm text-gray-600">Characters (no spaces)</div>
          </div>
          
          <div className="bg-orange-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.sentences}</div>
            <div className="text-sm text-gray-600">Sentences</div>
          </div>
          
          <div className="bg-red-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-red-600">{stats.paragraphs}</div>
            <div className="text-sm text-gray-600">Paragraphs</div>
          </div>
          
          <div className="bg-indigo-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-indigo-600">{stats.readingTime}</div>
            <div className="text-sm text-gray-600">Min read time</div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-medium text-gray-900 mb-2">Quick Tips:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Reading time is calculated at 200 words per minute</li>
            <li>• Sentences are counted by periods, exclamation marks, and question marks</li>
            <li>• Paragraphs are separated by double line breaks</li>
            <li>• All statistics update in real-time as you type</li>
          </ul>
        </div>
      </div>
    </ToolPage>
  )
}

export default WordCounter

