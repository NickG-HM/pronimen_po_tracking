import React, { useState } from 'react'
import { Plus, MessageSquare, Trash2, Edit3, Check, X } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import clsx from 'clsx'

function Sidebar({ 
  conversations, 
  activeConversationId, 
  onSelectConversation, 
  onNewConversation, 
  onDeleteConversation,
  isOpen,
  onToggle 
}) {
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')

  const startEditing = (conversation) => {
    setEditingId(conversation.id)
    setEditTitle(conversation.title)
  }

  const saveEdit = () => {
    // In a real app, you'd call an update function here
    setEditingId(null)
    setEditTitle('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditTitle('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      saveEdit()
    } else if (e.key === 'Escape') {
      cancelEdit()
    }
  }

  if (!isOpen) {
    return (
      <div className="w-16 bg-gray-900 border-r border-gray-800 flex flex-col items-center py-4">
        <button
          onClick={onNewConversation}
          className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center mb-4 transition-colors"
          title="New Chat"
        >
          <Plus className="w-5 h-5 text-gray-300" />
        </button>
        
        <div className="flex-1 w-full space-y-2">
          {conversations.slice(0, 5).map((conversation) => (
            <button
              key={conversation.id}
              onClick={() => onSelectConversation(conversation.id)}
              className={clsx(
                "w-10 h-10 mx-auto rounded-lg flex items-center justify-center transition-colors",
                activeConversationId === conversation.id
                  ? "bg-primary-600 text-white"
                  : "bg-gray-800 hover:bg-gray-700 text-gray-300"
              )}
              title={conversation.title}
            >
              <MessageSquare className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="w-80 bg-gray-900 border-r border-gray-800 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <button
          onClick={onNewConversation}
          className="w-full flex items-center gap-3 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-gray-200"
        >
          <Plus className="w-5 h-5" />
          <span className="font-medium">New Chat</span>
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide p-2">
        <div className="space-y-1">
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={clsx(
                "group relative rounded-lg transition-colors",
                activeConversationId === conversation.id
                  ? "bg-gray-800"
                  : "hover:bg-gray-800"
              )}
            >
              <button
                onClick={() => onSelectConversation(conversation.id)}
                className="w-full text-left p-3 flex items-center gap-3"
              >
                <MessageSquare className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  {editingId === conversation.id ? (
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onKeyDown={handleKeyPress}
                        className="flex-1 bg-gray-700 text-gray-200 text-sm px-2 py-1 rounded border-none outline-none focus:ring-1 focus:ring-primary-500"
                        autoFocus
                      />
                      <button
                        onClick={saveEdit}
                        className="p-1 hover:bg-gray-600 rounded"
                      >
                        <Check className="w-3 h-3 text-green-400" />
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="p-1 hover:bg-gray-600 rounded"
                      >
                        <X className="w-3 h-3 text-red-400" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="text-gray-200 text-sm font-medium truncate">
                        {conversation.title}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {formatDistanceToNow(new Date(conversation.updatedAt), { addSuffix: true })}
                      </div>
                    </>
                  )}
                </div>
              </button>

              {/* Action buttons */}
              {editingId !== conversation.id && (
                <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      startEditing(conversation)
                    }}
                    className="p-1.5 hover:bg-gray-700 rounded text-gray-400 hover:text-gray-200"
                    title="Rename"
                  >
                    <Edit3 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteConversation(conversation.id)
                    }}
                    className="p-1.5 hover:bg-gray-700 rounded text-gray-400 hover:text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <div className="text-xs text-gray-500 text-center">
          <div className="mb-1">Pronimen AI Assistant</div>
          <div>Telecommunications Infrastructure Expert</div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar 