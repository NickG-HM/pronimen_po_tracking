import React, { useState, useRef, useEffect } from 'react'
import { Send, Loader2, Copy, ThumbsUp, ThumbsDown } from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'
import { useChat } from '../context/ChatContext'
import MessageBubble from './MessageBubble'
import WelcomeScreen from './WelcomeScreen'

function ChatInterface({ conversation, onUpdateConversation }) {
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const textareaRef = useRef(null)
  const { generateResponse, isLoading } = useChat()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [conversation?.messages, isTyping])

  const handleSendMessage = async (messageText) => {
    if (!messageText.trim() || isLoading || !conversation) return

    const userMessage = {
      id: uuidv4(),
      role: 'user',
      content: messageText.trim(),
      timestamp: new Date()
    }

    // Add user message immediately
    const updatedMessages = [...(conversation.messages || []), userMessage]
    onUpdateConversation(conversation.id, { 
      messages: updatedMessages,
      title: conversation.messages.length === 0 ? messageText.trim().slice(0, 50) : conversation.title
    })

    setInput('')
    setIsTyping(true)

    try {
      // Generate AI response
      const response = await generateResponse(messageText.trim(), conversation.messages)
      
      const assistantMessage = {
        id: uuidv4(),
        role: 'assistant',
        content: response,
        timestamp: new Date()
      }

      // Add assistant message
      onUpdateConversation(conversation.id, {
        messages: [...updatedMessages, assistantMessage]
      })
    } catch (error) {
      console.error('Failed to generate response:', error)
    } finally {
      setIsTyping(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await handleSendMessage(input)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px'
    }
  }

  useEffect(() => {
    adjustTextareaHeight()
  }, [input])

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p>Loading conversation...</p>
        </div>
      </div>
    )
  }

  const hasMessages = conversation.messages && conversation.messages.length > 0

  return (
    <div className="flex-1 flex flex-col">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">
        {!hasMessages ? (
          <WelcomeScreen onSendMessage={handleSendMessage} />
        ) : (
          <div className="max-w-4xl mx-auto px-4 py-6">
            {conversation.messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                onCopy={() => navigator.clipboard.writeText(message.content)}
              />
            ))}
            
            {/* Typing indicator */}
            {isTyping && (
              <div className="flex items-start gap-4 mb-6">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">P</span>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm text-gray-500">Pronimen AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area - Only show when there are messages (not on welcome screen) */}
      {hasMessages && (
        <div className="border-t border-gray-200 bg-white">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <form onSubmit={handleSubmit} className="relative">
              <div className="flex items-end gap-3">
                <div className="flex-1 relative">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about telecommunications infrastructure, fiber optics, network equipment..."
                    className="w-full p-4 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none min-h-[56px] max-h-[200px]"
                    rows={1}
                    disabled={isLoading}
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="absolute right-3 bottom-3 p-2 bg-primary-500 hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </form>
            
            <div className="mt-2 text-xs text-gray-500 text-center">
              Pronimen AI can help with telecommunications infrastructure questions. 
              <span className="hidden sm:inline"> Press Enter to send, Shift+Enter for new line.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChatInterface 