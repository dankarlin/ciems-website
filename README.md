# CIEMS Website

A modern, single-page scroll website for the Center for International Emergency Medical Services (CIEMS), built with React, Bootstrap, and Vite. This enhanced version expands on the content of the original CIEMS.org website with improved design, interactivity, and comprehensive project information.

## 🌟 Features

- **Single Page Scroll Design**: Smooth scrolling navigation between sections
- **Responsive Design**: Mobile-first approach using React Bootstrap
- **Enhanced Content**: Expanded and enriched content based on the original CIEMS.org
- **Modern Stack**: Built with React 19, Vite 6, and Bootstrap 5
- **GitHub Pages Ready**: Configured for easy deployment to GitHub Pages

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### GitHub Pages Deployment

1. **Update package.json**: Replace `username` in the homepage URL with your GitHub username:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/ciems-website"
   ```

2. **Deploy to GitHub Pages**:
   ```bash
   npm run deploy
   ```

## 📋 Project Structure

```
src/
├── components/
│   ├── Hero.jsx        # Hero section with call-to-action
│   ├── About.jsx       # About CIEMS with mission info
│   ├── Projects.jsx    # Detailed project information
│   ├── Contact.jsx     # Contact form and information
│   └── Footer.jsx      # Footer with links and info
├── App.jsx            # Main application with navigation
├── App.css            # Custom styles and animations
└── main.jsx           # Application entry point
```

## 🎨 Design Features

- **Modern UI**: Clean, professional design with smooth animations
- **Brand Colors**: Custom color scheme reflecting healthcare/medical theme
- **Interactive Elements**: Hover effects and smooth transitions
- **Accessibility**: Proper semantic HTML and navigation
- **Performance**: Optimized for fast loading and smooth scrolling

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🛠 Technologies Used

- **React 19**: Latest React with hooks and modern patterns
- **React Bootstrap**: Bootstrap components for React
- **React Scroll**: Smooth scrolling navigation
- **Vite**: Fast build tool and development server
- **Bootstrap 5**: Modern CSS framework
- **GitHub Pages**: Free hosting for static websites

## 📈 Enhanced Content

This website significantly expands on the original CIEMS.org content with:

- Detailed project descriptions and features
- Comprehensive about section with mission and values
- Interactive contact form with multiple inquiry types
- Partnership opportunities and collaboration information
- Enhanced visual design with icons and imagery
- Professional service offerings and capabilities

## 🚀 Deployment

### Manual Deployment

1. Build the project: `npm run build`
2. Deploy the `dist` folder to your web server

### Automated GitHub Pages Deployment

1. Push your code to a GitHub repository
2. Update the homepage URL in `package.json`
3. Run `npm run deploy`
4. Enable GitHub Pages in your repository settings

## 📧 Contact

For questions about the CIEMS organization:
- **Email**: info@ciems.org
- **Phone**: +1 (201) 212-6643
- **Address**: 447 Broadway 2FL310, New York, NY 10013

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
