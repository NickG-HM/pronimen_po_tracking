import React, { useState } from 'react'
import { Cable, Network, Zap, Building2, Globe, Wrench, Package, Award, Send } from 'lucide-react'

function WelcomeScreen({ onSendMessage }) {
  const [inputMessage, setInputMessage] = useState('')

  const suggestions = [
    {
      icon: Package,
      title: "PR-SDC Repair Kit",
      description: "Learn about our flagship fiber cable split duct repair solution",
      prompt: "Tell me about the PR-SDC Fibre Cable Split Duct Tapered Step Down/Up Coupler Repair Kit"
    },
    {
      icon: Cable,
      title: "Cable & Duct Solutions",
      description: "Explore our underground ducting and cable management systems",
      prompt: "What cable management and ducting solutions does Pronimen manufacture?"
    },
    {
      icon: Network,
      title: "Telecom Infrastructure",
      description: "Discover our operator-approved telecommunications products",
      prompt: "What telecommunications infrastructure products does Pronimen offer for telecom operators?"
    },
    {
      icon: Building2,
      title: "Manufacturing Excellence",
      description: "Learn about our 22+ years of manufacturing experience and capabilities",
      prompt: "Describe Pronimen's manufacturing capabilities and production standards"
    },
    {
      icon: Globe,
      title: "Global Reach & Compliance",
      description: "Understand our international presence and product certifications",
      prompt: "What regions does Pronimen serve and what certifications do your products have?"
    },
    {
      icon: Award,
      title: "Quality & Innovation",
      description: "Discover our approach to product quality and industry innovation",
      prompt: "How does Pronimen ensure product quality and drive innovation in telecommunications infrastructure?"
    }
  ]

  const handleSuggestionClick = (prompt) => {
    setInputMessage(prompt)
    // Focus the textarea after setting the message
    setTimeout(() => {
      const textarea = document.querySelector('textarea')
      if (textarea) {
        textarea.focus()
        textarea.setSelectionRange(textarea.value.length, textarea.value.length)
      }
    }, 100)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputMessage.trim()) {
      onSendMessage(inputMessage.trim())
      setInputMessage('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Header Section - Compact */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Welcome to Pronimen AI
          </h1>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Your expert assistant for telecommunications infrastructure. Ask me about fiber optics, 
            network equipment, cable management, and our 20+ years of manufacturing experience.
          </p>
        </div>
      </div>

      {/* Main Chat Area - 3x Larger */}
      <div className="flex-1 bg-gray-50 px-8 py-8">
        <div className="max-w-6xl mx-auto h-full">
          {/* Message Input Field - Moved to top for convenience */}
          <div className="bg-white rounded-xl p-4 mb-6 border border-gray-200 shadow-sm">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <div className="flex-1">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about Pronimen's telecommunications infrastructure products..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows="2"
                />
              </div>
              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Send
              </button>
            </form>
          </div>

          {/* Large Suggestions Grid - 3x bigger */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 h-full min-h-[400px]">
            {suggestions.map((suggestion, index) => {
              const IconComponent = suggestion.icon
              return (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion.prompt)}
                  className="p-8 bg-white border border-gray-200 rounded-2xl hover:border-primary-300 hover:shadow-lg transition-all duration-200 text-left group h-full flex flex-col"
                >
                  <div className="flex flex-col items-start gap-4 h-full">
                    <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                      <IconComponent className="w-7 h-7 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors text-lg">
                        {suggestion.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {suggestion.description}
                      </p>
                    </div>
                    <div className="mt-auto">
                      <div className="text-xs text-primary-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Click to add to input →
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">
              Specializing in Product Quality, Product Compliance, and Production Efficiency
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WelcomeScreen 