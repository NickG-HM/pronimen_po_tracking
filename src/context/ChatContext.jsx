import React, { createContext, useContext, useReducer } from 'react'
import { callDeepSeekAPI } from '../services/deepseekApi.js'

const ChatContext = createContext()

const initialState = {
  isLoading: false,
  error: null,
  currentModel: 'deepseek-chat',
  settings: {
    temperature: 0.7,
    maxTokens: 2048,
    systemPrompt: 'You are Pronimen AI, an expert assistant for telecommunications infrastructure based on verified company information.'
  }
}

function chatReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    case 'SET_MODEL':
      return { ...state, currentModel: action.payload }
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } }
    default:
      return state
  }
}

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(chatReducer, initialState)

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading })
  }

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error })
  }

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const setModel = (model) => {
    dispatch({ type: 'SET_MODEL', payload: model })
  }

  const updateSettings = (settings) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: settings })
  }

  // Generate AI response using DeepSeek API
  const generateResponse = async (message, conversationHistory = []) => {
    setLoading(true)
    clearError()

    try {
      // Prepare messages for API call
      const messages = [
        ...conversationHistory.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        {
          role: 'user',
          content: message
        }
      ]

      // Call DeepSeek API
      const response = await callDeepSeekAPI(messages)
      return response

    } catch (error) {
      console.error('Failed to generate response:', error)
      setError('Failed to generate response. Please try again.')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const value = {
    ...state,
    setLoading,
    setError,
    clearError,
    setModel,
    updateSettings,
    generateResponse
  }

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider')
  }
  return context
} 