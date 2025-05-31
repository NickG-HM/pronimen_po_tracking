import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ChatInterface from './components/ChatInterface'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import { ChatProvider } from './context/ChatContext'
import { v4 as uuidv4 } from 'uuid'

function App() {
  const [conversations, setConversations] = useState([])
  const [activeConversationId, setActiveConversationId] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Initialize with a default conversation
  useEffect(() => {
    const defaultConversation = {
      id: uuidv4(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setConversations([defaultConversation])
    setActiveConversationId(defaultConversation.id)
  }, [])

  const createNewConversation = () => {
    const newConversation = {
      id: uuidv4(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setConversations(prev => [newConversation, ...prev])
    setActiveConversationId(newConversation.id)
  }

  const updateConversation = (id, updates) => {
    setConversations(prev => 
      prev.map(conv => 
        conv.id === id 
          ? { ...conv, ...updates, updatedAt: new Date() }
          : conv
      )
    )
  }

  const deleteConversation = (id) => {
    setConversations(prev => {
      const filtered = prev.filter(conv => conv.id !== id)
      if (activeConversationId === id && filtered.length > 0) {
        setActiveConversationId(filtered[0].id)
      } else if (filtered.length === 0) {
        createNewConversation()
      }
      return filtered
    })
  }

  const activeConversation = conversations.find(conv => conv.id === activeConversationId)

  return (
    <ChatProvider>
      <Router>
        <div className="flex h-screen bg-gray-50">
          {/* Sidebar */}
          <Sidebar
            conversations={conversations}
            activeConversationId={activeConversationId}
            onSelectConversation={setActiveConversationId}
            onNewConversation={createNewConversation}
            onDeleteConversation={deleteConversation}
            isOpen={sidebarOpen}
            onToggle={() => setSidebarOpen(!sidebarOpen)}
          />

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            <Header 
              onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
              sidebarOpen={sidebarOpen}
            />
            
            <Routes>
              <Route 
                path="/" 
                element={
                  <ChatInterface
                    conversation={activeConversation}
                    onUpdateConversation={updateConversation}
                  />
                } 
              />
            </Routes>
          </div>
        </div>
      </Router>
    </ChatProvider>
  )
}

export default App 