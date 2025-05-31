# Pronimen Chat - AI Assistant for Telecommunications

A modern chat interface inspired by ChatGPT, Claude, and Perplexity, specifically designed for Pronimen's telecommunications infrastructure business.

## 🚀 Features

### Modern Chat Interface
- **Clean, responsive design** similar to leading AI chat platforms
- **Real-time messaging** with typing indicators
- **Message history** with conversation management
- **Markdown support** for rich text formatting
- **Code syntax highlighting** for technical discussions
- **Copy/paste functionality** for easy sharing

### Pronimen-Specific Features
- **Telecommunications expertise** - AI trained on Pronimen's business domain
- **Product knowledge** - Information about fiber optics, network equipment, and infrastructure
- **Company context** - 20+ years of manufacturing experience since 2003
- **Technical support** - Guidance on installation, maintenance, and compliance
- **Global standards** - Information about international certifications and approvals

### User Experience
- **Sidebar navigation** with conversation history
- **Collapsible interface** for mobile and desktop
- **Welcome screen** with suggested prompts
- **Message actions** - Copy, like/dislike feedback
- **Responsive design** - Works on all device sizes
- **Accessibility** - Keyboard navigation and screen reader support

## 🛠 Technology Stack

- **React 18** - Modern React with hooks and context
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful, customizable icons
- **React Markdown** - Markdown rendering with syntax highlighting
- **Framer Motion** - Smooth animations and transitions
- **Date-fns** - Date formatting and manipulation

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pronimen-chat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗 Project Structure

```
src/
├── components/           # React components
│   ├── ChatInterface.jsx # Main chat interface
│   ├── Header.jsx        # Top navigation bar
│   ├── Sidebar.jsx       # Conversation sidebar
│   ├── MessageBubble.jsx # Individual message display
│   └── WelcomeScreen.jsx # Initial welcome screen
├── context/              # React context providers
│   └── ChatContext.jsx   # Chat state management
├── App.jsx              # Main application component
├── main.jsx             # React entry point
└── index.css            # Global styles and Tailwind
```

## 🎨 Design Philosophy

### Visual Design
- **Clean and minimal** - Focus on content, not interface
- **Professional appearance** - Suitable for B2B telecommunications
- **Consistent branding** - Pronimen blue color scheme
- **Modern typography** - Inter font for readability

### User Experience
- **Intuitive navigation** - Familiar chat interface patterns
- **Fast interactions** - Optimistic UI updates
- **Contextual help** - Suggested prompts and guidance
- **Error handling** - Graceful failure states

### Technical Approach
- **Component-based** - Reusable, maintainable code
- **State management** - React Context for global state
- **Performance** - Optimized rendering and lazy loading
- **Accessibility** - WCAG compliance and keyboard support

## 🔧 Customization

### Branding
- Update colors in `tailwind.config.js`
- Modify logo and company info in components
- Customize welcome screen content

### AI Responses
- Edit response logic in `ChatContext.jsx`
- Add new conversation topics
- Integrate with real AI APIs

### Features
- Add new message types (images, files, etc.)
- Implement user authentication
- Add conversation export/import
- Create admin dashboard

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy Options
- **Vercel** - Automatic deployments from Git
- **Netlify** - Static site hosting with forms
- **AWS S3** - Static website hosting
- **Docker** - Containerized deployment

## 📱 Mobile Support

The interface is fully responsive and optimized for:
- **Mobile phones** - Touch-friendly interface
- **Tablets** - Adaptive layout
- **Desktop** - Full feature set
- **Large screens** - Optimal content width

## 🔒 Security Considerations

- **Input sanitization** - Prevent XSS attacks
- **Content Security Policy** - Restrict resource loading
- **HTTPS only** - Secure data transmission
- **Rate limiting** - Prevent abuse (when integrated with backend)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🏢 About Pronimen

Pronimen has been manufacturing telecommunications infrastructure equipment since 2003, specializing in:

- **Fiber optic solutions** - Cables, connectors, and enclosures
- **Network equipment** - Infrastructure for telecom operators
- **Cable management** - Underground ducting and overhead systems
- **Global compliance** - BT3002 approved and international standards
- **Manufacturing excellence** - Facilities across China with British engineering standards

For more information, visit [pronimen.com](https://pronimen.com)

## 📞 Support

For technical support or questions about this chat interface:
- Create an issue in this repository
- Contact the development team
- Check the documentation wiki

---

*Built with ❤️ for Pronimen's telecommunications infrastructure expertise* 