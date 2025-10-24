# Simple Portfolio Website

A modern, responsive portfolio website built with pure HTML, CSS, and JavaScript - no build tools required!

## 🚀 Features

- **Pure HTML/CSS/JS**: No Node.js or build tools needed
- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Clean, professional design with smooth animations
- **Interactive Elements**: Smooth scrolling, mobile menu, animated skill bars
- **Contact Form**: Functional contact form with validation
- **Dynamic Content**: Projects loaded from JavaScript data
- **Easy to Customize**: Simple to modify colors, content, and styling

## 📁 Files Structure

```
portfolio-website/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎯 Getting Started

1. **Download the files**: Save all files in the same folder
2. **Open in browser**: Double-click `index.html` or open it in any web browser
3. **That's it!** No installation or setup required

## 🎨 Customization

### Personal Information
Edit the following in `index.html`:
- **Name**: Change "Your Name" to your actual name
- **Title**: Update "Full-Stack Developer" to your profession
- **Bio**: Modify the about section with your story
- **Contact Info**: Update email, phone, and location
- **Social Links**: Add your GitHub, LinkedIn, Twitter URLs

### Projects
Edit the `portfolioData.projects` array in `script.js`:
```javascript
const portfolioData = {
    projects: [
        {
            id: 1,
            title: 'Your Project Title',
            description: 'Project description...',
            technologies: ['React', 'Node.js', 'MongoDB'],
            image: '🚀', // Use emoji or replace with image path
            github: 'https://github.com/yourusername/project',
            live: 'https://your-project-demo.com'
        },
        // Add more projects...
    ]
};
```

### Styling
Modify `styles.css` to customize:
- **Colors**: Change the gradient colors (`#667eea`, `#764ba2`)
- **Fonts**: Update the Google Fonts import
- **Spacing**: Adjust padding and margins
- **Animations**: Modify transition durations

### Skills
Update the skills section in `index.html`:
- Change skill names and percentages
- Add or remove skill categories
- Modify the skill bar animations

## 🌟 Key Features Explained

### Responsive Design
- Mobile-first CSS approach
- Hamburger menu for mobile devices
- Flexible grid layouts
- Optimized typography for all screen sizes

### Interactive Elements
- Smooth scrolling navigation
- Animated skill progress bars
- Hover effects on project cards
- Mobile menu toggle
- Contact form validation

### Modern CSS Features
- CSS Grid and Flexbox layouts
- CSS custom properties (variables)
- Smooth transitions and animations
- Backdrop blur effects
- Gradient backgrounds

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🚀 Deployment

### Option 1: GitHub Pages
1. Create a GitHub repository
2. Upload your files
3. Enable GitHub Pages in repository settings
4. Your site will be live at `https://yourusername.github.io/repository-name`

### Option 2: Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your folder
3. Get instant deployment with custom domain

### Option 3: Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Deploy with one click

## 🎨 Design Features

- **Modern Gradient Backgrounds**: Beautiful color combinations
- **Smooth Animations**: Hover effects and transitions
- **Professional Typography**: Clean, readable fonts
- **Card-based Layout**: Organized content presentation
- **Interactive Elements**: Engaging user experience

## 📧 Contact Form

The contact form includes:
- Client-side validation
- Success/error messages
- Smooth animations
- Mobile-friendly design

**Note**: The form currently shows a success message but doesn't actually send emails. To add real email functionality, you would need a backend service or use a service like Formspree, Netlify Forms, or EmailJS.

## 🔧 Advanced Customization

### Adding New Sections
1. Add HTML structure in `index.html`
2. Add CSS styles in `styles.css`
3. Add JavaScript functionality in `script.js` (if needed)

### Changing Color Scheme
Update these CSS variables in `styles.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --text-color: #333;
    --bg-color: #fff;
}
```

### Adding Animations
Use CSS animations or JavaScript for:
- Page load animations
- Scroll-triggered effects
- Interactive hover states
- Loading animations

## 📞 Support

If you need help customizing your portfolio:
1. Check the code comments in each file
2. Modify the HTML structure as needed
3. Update CSS styles for visual changes
4. Add JavaScript for interactive features

## 📄 License

This project is open source and available under the MIT License.

---

**Enjoy building your portfolio!** 🎉
