# Resume Builder Frontend

Modern, responsive React application for building ATS-friendly resumes with AI assistance.

## Features

- 🎨 Clean, modern UI with Tailwind CSS
- 🤖 AI-powered resume generation using Google Gemini
- 📄 PDF export functionality
- ✨ Real-time preview
- 📱 Responsive design

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```

   Application will start at `http://localhost:5173`

## Dependencies

- **React** - UI framework
- **Tailwind CSS** - Styling
- **jsPDF** - PDF generation
- **Axios** - HTTP client
- **Vite** - Build tool

## Usage

1. Fill in your personal information in the form
2. Click "Build Your Resume" to generate AI-powered resume
3. Review and edit the generated resume
4. Click "Download Resume" to export as PDF

## Project Structure
```
frontend/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
└── vite.config.js
```

## Backend Connection

Make sure the backend server is running at `http://127.0.0.1:8000` before using the application.
