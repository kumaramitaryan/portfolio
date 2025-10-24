# Portfolio Website

A modern, responsive portfolio website built with Next.js, Node.js, and CSS.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations
- **Dynamic Content**: Projects loaded from backend API
- **Contact Form**: Functional contact form with email integration
- **Skills Section**: Interactive skill bars with percentages
- **Smooth Scrolling**: Smooth navigation between sections

## Tech Stack

### Frontend
- **Next.js 14**: React framework for production
- **React 18**: Modern React with hooks
- **CSS3**: Custom styling with modern features
- **Responsive Design**: Mobile-first approach

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **Nodemailer**: Email functionality
- **CORS**: Cross-origin resource sharing

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

4. Run the development servers:
```bash
# Run both frontend and backend
npm run dev:full

# Or run them separately:
# Frontend (Next.js)
npm run dev

# Backend (Node.js)
npm run server
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
portfolio-website/
├── components/          # React components
│   ├── Header.js
│   ├── Hero.js
│   ├── About.js
│   ├── Projects.js
│   ├── Skills.js
│   ├── Contact.js
│   └── Footer.js
├── pages/              # Next.js pages
│   ├── index.js        # Home page
│   └── _app.js         # App wrapper
├── server/             # Backend API
│   └── index.js        # Express server
├── styles/             # CSS styles
│   └── globals.css     # Global styles
├── package.json        # Dependencies
└── README.md          # This file
```

## Customization

### Personal Information
Update the following files with your information:

1. **components/Hero.js**: Change name and title
2. **components/About.js**: Update bio and stats
3. **components/Contact.js**: Update contact details
4. **server/index.js**: Update project data

### Styling
Modify `styles/globals.css` to customize:
- Colors and gradients
- Fonts and typography
- Spacing and layout
- Animations and transitions

### Projects
Update the projects array in `server/index.js`:
```javascript
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Project description',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: '/images/project1.jpg',
    github: 'https://github.com/username/project1',
    live: 'https://project1-demo.com'
  },
  // Add more projects...
];
```

## Deployment

### Frontend (Vercel)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Backend (Heroku/Railway)
1. Create a new app on your platform
2. Connect your GitHub repository
3. Set environment variables
4. Deploy

## API Endpoints

- `GET /api/health` - Server health check
- `GET /api/projects` - Get all projects
- `POST /api/contact` - Send contact form email

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you have any questions or need help, feel free to reach out!
