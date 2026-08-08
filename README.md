# Priyarajsinh Vala — Personal Developer Portfolio

<div align="center">
  <img src="https://img.shields.io/badge/Vanilla_HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/Vanilla_CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
</div>

## Description
A highly polished, premium dark-themed ("Midnight Sapphire") personal developer portfolio built entirely from scratch. This project demonstrates strong full-stack capabilities, avoiding heavy frontend frameworks in favor of Vanilla JS and CSS, while utilizing a robust Node.js/Express.js backend backed by a MySQL database for all content management.

## Live Demo
[Vercel Deployment Link Placeholder]

## Tech Stack
| Layer | Technology |
|-------|------------|
| **Frontend** | Vanilla HTML5, CSS3, JavaScript (ES6+) |
| **Backend** | Node.js, Express.js (v4) |
| **Database** | MySQL (via `mysql2/promise`) |
| **Security** | Helmet, CORS, Express-Rate-Limit |
| **Design** | CSS Custom Properties, Glassmorphism |
| **Hosting** | Vercel (Serverless Functions) |

## Features
- **Dynamic Content:** All profile data, skills, projects, and history are fetched from the MySQL database.
- **Scroll Reveals:** Smooth, IntersectionObserver-based entry animations for all page elements.
- **Midnight Sapphire Theme:** Premium dark aesthetic with glowing accents, glassmorphic navbars, and interactive hover effects.
- **Project Filtering:** Dynamic category-based filtering for portfolio projects.
- **Contact Form:** Integrated secure contact form setup.
- **Fully Responsive:** Optimized layouts across desktop, tablet, and mobile devices.

## Project Structure
\`\`\`
Portfolio/
├── api/                  # Vercel entry
├── assets/               # Static images/resume
├── backend/              # Node/Express API
│   ├── api/              # Route definitions
│   ├── config/           # Database setup
│   ├── controllers/      # Route logic
│   ├── middleware/       # Error handling
│   ├── models/           # DB helpers
│   └── utils/            # Standard JSON responses
├── css/                  # Styling system
├── html/                 # Views
├── js/                   # Frontend logic
└── docs/                 # Documentation
\`\`\`

## Setup Instructions

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/valapriyarajsinh/Portfolio.git
   cd Portfolio
   \`\`\`

2. **Install Dependencies**
   \`\`\`bash
   npm run install-all
   \`\`\`

3. **Configure Environment**
   Create a `.env` file in the `backend/` directory:
   \`\`\`env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=portfolio_db
   PORT=3000
   \`\`\`

4. **Initialize Database**
   Ensure your MySQL server (e.g., XAMPP) is running.
   \`\`\`bash
   node backend/init_db.js
   \`\`\`

5. **Run the Application**
   \`\`\`bash
   npm run dev
   \`\`\`
   Access the app at `http://localhost:3000`.

## API Endpoints
All endpoints are prefixed with `/api/`
- `GET /profile` - Retrieve site profile
- `GET /skills` - Retrieve organized skills
- `GET /projects` - Retrieve active projects
- `GET /projects/featured` - Retrieve showcase projects
- `GET /projects/:slug` - Retrieve detailed single project
- `GET /education` - Retrieve education timeline
- `GET /experience` - Retrieve work history
- `POST /contact` - Submit a message

## License
MIT License
