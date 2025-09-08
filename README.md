# 📄 Resume Analyzer

A modern, full-stack web application for AI-powered resume analysis and career insights.

![Resume Analyzer](https://img.shields.io/badge/React-18.2.0-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-0.116.1-green) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue) ![Gemini](https://img.shields.io/badge/Gemini-2.0-orange)

## ✨ Features

### 🚀 Core Functionality
- **PDF Resume Upload** - Drag & drop or click to upload PDF files
- **AI-Powered Analysis** - Google Gemini 2.0 Flash for intelligent resume parsing
- **Structured Data Extraction** - Contact info, skills, experience, education
- **Resume Rating & Feedback** - AI-generated improvement suggestions
- **Historical Tracking** - View all previously analyzed resumes

### 🎨 Modern UI/UX
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Beautiful Interface** - Modern card-based layout with smooth animations
- **Intuitive Navigation** - Tabbed interface for easy switching
- **Loading States** - Professional loading spinners and progress indicators
- **Error Handling** - Clear error messages and retry options

### 📊 Data Visualization
- **Interactive Tables** - Sortable, searchable resume history
- **Rating System** - Visual star ratings and color-coded status badges
- **Skill Tags** - Organized skill display with color coding
- **Detailed Analysis** - Comprehensive breakdown of resume components

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **CSS3** - Custom modern styling with CSS variables
- **Axios** - HTTP client for API communication
- **Responsive Design** - Mobile-first approach

### Backend
- **FastAPI** - High-performance async web framework
- **SQLAlchemy** - ORM for database operations
- **PostgreSQL** - Robust relational database
- **Google Gemini AI** - Advanced language model for analysis

### AI & Processing
- **Google Gemini 2.0 Flash** - Latest AI model for text analysis
- **pdfplumber** - PDF text extraction library
- **Async Processing** - Non-blocking file processing

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Python 3.8+
- PostgreSQL 14+
- Google Gemini API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd resume-analyzer
   ```

2. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Database Setup**
   ```bash
   # Create PostgreSQL database
   createdb resume_analyzer

   # Run the table creation script
   psql -d resume_analyzer -f create_table.sql
   ```

4. **Environment Configuration**
   ```bash
   # Update .env file with your credentials
   cp .env.example .env
   # Edit .env with your PostgreSQL and Gemini API credentials
   ```

5. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start Backend**
   ```bash
   cd backend
   source venv/bin/activate
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

2. **Start Frontend** (in new terminal)
   ```bash
   cd frontend
   npm start
   ```

3. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

## 📱 Usage Guide

### Upload & Analyze Resume
1. Navigate to "Resume Analysis" tab
2. Drag & drop your PDF resume or click to browse
3. Click "🚀 Analyze Resume" button
4. Wait for AI processing (may take 30-60 seconds)
5. View detailed analysis results

### View Historical Analysis
1. Switch to "Historical Viewer" tab
2. Browse your previously analyzed resumes
3. Click "👁️ View Details" for full analysis
4. Review ratings, skills, and improvement suggestions

### Understanding Results
- **Resume Rating**: AI-generated score (1-10) with star visualization
- **Skills Extraction**: Technical and soft skills identified
- **Improvement Areas**: Specific suggestions for resume enhancement
- **Career Insights**: Upskilling recommendations

## 🔧 Configuration

### Environment Variables (.env)
```env
# Database Configuration
DB_USER=your_postgres_user
DB_HOST=localhost
DB_NAME=resume_analyzer
DB_PASSWORD=your_postgres_password
DB_PORT=5432

# AI Configuration
GOOGLE_API_KEY=your_gemini_api_key
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/resumes/upload` | Upload and analyze PDF resume |
| GET | `/api/resumes/` | Get list of all resumes |
| GET | `/api/resumes/{id}` | Get detailed analysis for specific resume |

## 🎨 Design Features

### Color Scheme
- **Primary**: Blue (#2563eb) for actions and highlights
- **Success**: Green (#10b981) for positive feedback
- **Warning**: Yellow (#f59e0b) for ratings and alerts
- **Error**: Red (#ef4444) for errors and issues

### Typography
- **Headers**: Modern sans-serif fonts
- **Body**: Clean, readable typography
- **Icons**: Emoji and SVG icons for visual appeal

### Responsive Breakpoints
- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## 🐛 Troubleshooting

### Common Issues

**Network Error on Upload**
- Ensure backend is running on port 8000
- Check CORS settings in FastAPI
- Verify API key is valid

**PDF Processing Fails**
- Ensure PDF is not password-protected
- Check file size (max 10MB recommended)
- Verify PDF contains extractable text

**Database Connection Issues**
- Confirm PostgreSQL is running
- Check database credentials in .env
- Ensure database and tables exist

### Debug Mode
- Frontend: Open browser DevTools (F12) for console logs
- Backend: Check terminal output for FastAPI logs
- Database: Use `psql` to verify data insertion

## 📈 Future Enhancements

- [ ] Resume comparison feature
- [ ] Export analysis reports (PDF/Word)
- [ ] Job matching with uploaded resumes
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Resume templates and suggestions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Google Gemini AI for powerful language processing
- FastAPI for excellent async web framework
- React for modern frontend development
- PostgreSQL for reliable data storage

---

**Made with ❤️ for career development and AI innovation**
