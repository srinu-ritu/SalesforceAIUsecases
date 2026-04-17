# Salesforce AI Use Case Explorer

A modern, responsive web application that helps organizations discover and implement AI use cases across all Salesforce modules.

## 🎯 Overview

The Salesforce AI Use Case Explorer is a production-ready SaaS-style dashboard that:
- Displays 25+ predefined AI use cases across all Salesforce modules
- Provides intelligent filtering and search capabilities
- Generates detailed, AI-powered implementation steps dynamically using Ollama
- Offers export to PDF and copy-to-clipboard functionality
- Includes dark mode support and favorites management
- Provides actionable guidance for presales and implementation teams

## ✨ Features

### Core Features
- **📊 Use Case Directory**: Browse 25+ AI use cases across 10 Salesforce modules
- **🔍 Smart Filtering**: Filter by Salesforce module, user role, and search keywords
- **🤖 AI-Powered Implementation Steps**: Generate detailed step-by-step setup instructions using Llama models via Ollama
- **⚙️ Ollama Integration**: Configurable AI settings for different models and endpoints
- **💾 Favorites Management**: Save and quick-access favorite use cases
- **📋 Result Counter**: See how many use cases match your filters
- **🎨 Professional UI**: Modern, responsive SaaS dashboard design

### Advanced Features
- **🌙 Dark Mode**: Toggle between light and dark themes
- **📥 Export to PDF**: Download implementation steps as PDF files
- **📋 Copy to Clipboard**: Copy steps text for easy sharing
- **🔔 Toast Notifications**: Instant feedback on user actions
- **💾 Local Storage**: Persist preferences and favorites
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## 📁 File Structure

```
Salesforce-AI-UseCases/
├── index.html              # Main HTML file with page structure
├── styles.css              # Complete styling and animations
├── script.js               # All JavaScript logic and functionality
├── use-cases.json          # Use case data (25 predefined cases)
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- **Ollama**: Required for AI-powered implementation steps generation
- **Modern Web Browser**: Chrome, Firefox, Safari, or Edge
- **Internet Connection**: For loading external libraries (Bootstrap, Font Awesome)

### Ollama Setup
1. **Install Ollama**: Download and install Ollama from [ollama.ai](https://ollama.ai)
2. **Pull Llama Model**: Open terminal and run:
   ```bash
   ollama pull llama3.2
   ```
   Or use any other Llama model you prefer:
   ```bash
   ollama pull llama3.1
   ollama pull llama2:13b
   ```
3. **Start Ollama**: The Ollama service should start automatically, or run:
   ```bash
   ollama serve
   ```

### Troubleshooting
- **CORS Issues**: If you encounter CORS errors, you may need to run the app from a local server or configure Ollama CORS settings
- **Model Not Found**: Ensure you've pulled the correct model name (e.g., `llama3.2`, not `llama3.2:3b`)
- **Connection Failed**: Verify Ollama is running on the correct port (default: 11434)
- **Slow Generation**: First-time model loading may take longer; subsequent requests are faster

### Quick Start
1. Open `index.html` in any modern web browser
2. Click the "AI Settings" button in the navbar to configure Ollama
3. Test the connection using the "Test Connection" button
4. Browse use cases and click "Generate Steps" to see AI-powered implementation guides

### No Installation Required
- Pure HTML, CSS, and JavaScript
- Uses Bootstrap 5 CDN for styling
- Uses html2pdf library for PDF export
- Ollama provides AI capabilities locally

## 🤖 AI-Powered Features

### Dynamic Implementation Steps
- **Context-Aware Generation**: Each use case gets custom implementation steps based on its specific requirements
- **Salesforce Expertise**: The AI model is prompted with Salesforce-specific knowledge and best practices
- **Structured Output**: Responses are formatted into clear sections (Overview, Prerequisites, Steps, Tools, Outcome)
- **Fallback System**: If Ollama is unavailable, the app provides generic implementation guidance

### Ollama Integration
- **Local AI**: No data sent to external APIs - everything runs locally on your machine
- **Configurable Models**: Support for different Llama model variants (2B, 7B, 13B, 70B parameters)
- **Real-time Connection**: Test Ollama connectivity directly from the app
- **Error Handling**: Graceful degradation when AI services are unavailable

## 🎮 How to Use

### Browse Use Cases
1. View all 25 use cases displayed as cards
2. Each card shows:
   - Salesforce Module
   - Target Role
   - Use Case Name
   - Description
   - Business Value
   - Category

### Filter Use Cases
- **By Module**: Select from Sales Cloud, Service Cloud, Marketing Cloud, etc.
- **By Role**: Filter by End User, Sales Rep, Manager, Executive, etc.
- **By Keyword**: Search for specific use case names or features
- **Clear Filters**: Reset all filters to see all use cases

### Generate Implementation Steps
1. Click **"Generate Implementation Steps"** button on any use case
2. The app connects to your local Ollama instance and uses the Llama model to generate detailed, contextual implementation steps
3. Wait for the AI-generated implementation guide modal to load (includes loading animation)
4. Review the structured guide with:
   - **Overview**: What the use case accomplishes
   - **Prerequisites**: Requirements and licenses needed
   - **Implementation Steps**: Numbered step-by-step instructions
   - **Tools & Features**: Specific Salesforce features to use
   - **Expected Outcome**: Results to expect after implementation
3. View comprehensive steps including:
   - **Overview**: What the use case does
   - **Prerequisites**: Required licenses and setup
   - **Step-by-Step Setup**: 10+ detailed configuration steps
   - **Tools Used**: Salesforce features and technologies
   - **Expected Outcome**: Business impact and metrics

### Export & Share
- **Copy Steps**: Copies all implementation steps to clipboard
- **Export PDF**: Downloads steps as PDF with proper formatting
- **Share via Email**: Copy and paste into emails or documents

### Manage Favorites
- Click the ⭐ icon on any card to add to favorites
- View all favorites in the left sidebar
- Click a favorite to quickly filter to that use case
- Remove favorites with the X button

### Dark Mode
- Click the moon icon (🌙) in the top navbar
- Preference automatically saved to local storage
- Applies to all subsequent sessions

## 📊 Use Cases Included

### Sales Cloud (3)
- Lead Scoring
- Sales Forecasting
- Win/Loss Analysis

### Service Cloud (3)
- Case Classification
- Intelligent Case Recommendations
- Customer Sentiment Analysis

### Marketing Cloud (3)
- Email Personalization
- Optimal Send Time
- Campaign Performance Prediction

### Commerce Cloud (3)
- Product Recommendation
- Dynamic Pricing
- Customer Churn Prediction

### Data Cloud (3)
- Churn Prediction
- Customer Segmentation
- Next Best Action

### CPQ / Revenue Cloud (2)
- Smart Pricing
- Deal Risk Assessment

### Experience Cloud (2)
- Self-Service AI Chatbot
- Intelligent Content Recommendations

### Field Service (2)
- Predictive Maintenance
- Route Optimization

### Tableau / CRM Analytics (2)
- Predictive Analytics Dashboard
- Anomaly Detection

### Platform (2)
- Apex Code Generation
- Config Recommendation Engine

## 🔧 Technical Stack

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables and animations
- **JavaScript (ES6+)**: Class-based architecture
- **Bootstrap 5**: Responsive component framework

### Libraries
- **Bootstrap 5.3.0**: CSS framework
- **FontAwesome 6.4.0**: Icon library
- **html2pdf**: PDF export functionality
- **Ollama API**: Local AI model integration for dynamic content generation

### AI Integration
- **Ollama**: Local LLM runtime for privacy and offline capability
- **Llama Models**: Configurable Llama 2/3.x models for implementation guidance
- **REST API**: Direct integration with Ollama's HTTP API
- **Fallback System**: Graceful degradation when AI is unavailable

### Storage
- **localStorage**: For persisting favorites and dark mode preference

### Architecture
- **Single Page Application (SPA)**: No page reloads
- **Modular Design**: Organized class structure
- **Responsive Layout**: Flexbox and Grid
- **Dark Mode Support**: CSS variables for theming

## 🎨 Design Highlights

### Color Scheme
- **Primary**: #0066cc (Salesforce Blue)
- **Secondary**: #00a1de (Salesforce Light Blue)
- **Success**: #04844b
- **Light Background**: #f3f3f3
- **Dark Mode**: #1a1a1a

### UX Enhancements
- Smooth animations and transitions
- Card hover effects with elevation
- Loading spinners during generation
- Toast notifications for feedback
- Expand/collapse interface
- Professional SaaS dashboard aesthetic

### Responsive Breakpoints
- **Desktop**: Full sidebar + main content layout
- **Tablet (≤992px)**: Horizontal filter bar
- **Mobile (≤768px)**: Single column layout

## 💡 Key Features Explained

### Smart Implementation Generation
The app uses a **template-based generation system** rather than hardcoded steps:
- Different templates for each Salesforce module
- Role-specific variations
- Intelligent step sequencing
- Realistic timelines and prerequisites
- Best practices included

### Example: Lead Scoring Steps
When you click "Generate Implementation Steps" for a Lead Scoring use case:
1. The system identifies it's a Sales Cloud use case
2. Retrieves the Lead Scoring template
3. Generates 10+ specific steps including:
   - Enabling Einstein Features
   - Verifying data quality
   - Training the model
   - Configuring user interfaces
   - Testing and monitoring

### Filtering Logic
- Filters work independently (OR logic within, AND between them)
- Search indexes multiple fields (name, description, module)
- Results update in real-time
- Result counter provides visibility

### Favorites System
- Stored in localStorage for persistence
- Quick access via sidebar
- Click to filter to that use case
- Remove with single click

## 📱 Browser Compatibility

- **Chrome 90+**
- **Firefox 88+**
- **Safari 14+**
- **Edge 90+**
- **Mobile browsers** (Chrome, Safari on iOS)

## 🔐 Security & Privacy

- **No Backend**: Everything runs client-side
- **No Data Transmission**: No analytics or tracking
- **No External APIs**: Only CDN resources
- **Local Storage Only**: Data stored in browser only
- **GDPR Compliant**: No personal data collection

## 🚀 Deployment Options

### Option 1: Direct File Access
```bash
# Simply open in browser
open index.html
```

### Option 2: Local Server (Python)
```bash
python -m http.server 8000
# Access at http://localhost:8000
```

### Option 3: Local Server (Node)
```bash
npx http-server
# Access at http://localhost:8080
```

### Option 4: Cloud Deployment
- **GitHub Pages**: Upload files to gh-pages branch
- **Netlify**: Drag and drop files
- **Vercel**: Deploy static site
- **AWS S3**: Host as static website
- **Salesforce Sites**: Embed in Salesforce

## 🎯 Use Cases for Different Roles

### For Salesforce Presales
- Show customers what's possible with Salesforce AI
- Educate on multiple use cases quickly
- Print/export implementation guides
- Share tailored use cases by customer vertical

### For Salesforce Implementation Consultants
- Reference guide for client engagements
- Copy implementation steps for documentation
- Validate against customer requirements
- Train clients on AI capabilities

### For Salesforce Customers
- Discover what they can do with Salesforce AI
- Understand implementation effort
- Plan AI transformation roadmap
- Identify quick wins

### For Salesforce Architects
- Use as educational tool
- Reference for solution design
- Share with stakeholders
- Plan feature rollout

## 📊 Customization Guide

### Adding New Use Cases

Edit `use-cases.json`:
```json
{
  "id": 26,
  "module": "Your Module",
  "role": "Target Role",
  "use_case": "Use Case Name",
  "description": "What it does",
  "business_value": "Business impact",
  "category": "Category Type"
}
```

### Modifying Implementation Steps

Edit `script.js` and add a new generation method:
```javascript
generateYourModuleSteps(useCase) {
  return {
    overview: "...",
    prerequisites: [],
    steps: [],
    tools: [],
    outcome: "..."
  };
}
```

### Customizing Colors

Edit `styles.css` CSS variables:
```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
}
```

### Adding New Features

The modular class structure makes it easy to add:
- New filter types
- Analytics tracking
- User authentication
- Backend integration
- Additional export formats

## 🐛 Troubleshooting

### Use cases not loading
- Check browser console for errors (F12)
- Ensure `use-cases.json` is in same directory
- Check file permissions

### Dark mode not working
- Clear browser localStorage
- Try in private/incognito window
- Check CSS is loaded

### PDF export not working
- Disable content blockers
- Try different browser
- Check browser console for specific error

### Filters not responding
- Refresh page
- Check browser console
- Clear localStorage: `localStorage.clear()`

## 📝 Best Practices

1. **Keep use cases updated**: Review quarterly and add new modules
2. **Training**: Ensure team members know all features
3. **Sharing**: Export PDFs for offline sharing
4. **Customization**: Add company-specific implementation steps
5. **Feedback**: Gather user feedback for improvements

## 🎓 Learning Resources

- Salesforce AI Documentation: https://help.salesforce.com/s/search/All/Einstein
- Implementation Patterns: Salesforce implementation guides
- Use Cases: Customer success stories and case studies

## 📄 License & Usage

This application is provided as-is for educational and presales purposes. 
Feel free to customize and deploy according to your needs.

## 🤝 Support & Contributions

For questions or suggestions:
1. Check existing use cases for similar patterns
2. Follow the modular structure
3. Test thoroughly before deployment
4. Document custom changes

## 🎉 Features Roadmap

Potential future enhancements:
- [ ] User authentication and role-based access
- [ ] Backend integration for dynamic steps
- [ ] Video tutorials for each use case
- [ ] Interactive step-by-step guided tours
- [ ] Analytics tracking
- [ ] Multi-language support
- [ ] Custom branding for partners
- [ ] Integration with Salesforce org
- [ ] AI-powered chatbot for Q&A
- [ ] Community forum

---

**Built with ❤️ for the Salesforce community**

Version: 1.0.0
Last Updated: April 2026
