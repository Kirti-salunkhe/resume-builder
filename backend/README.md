# Resume Builder Backend

AI-powered resume builder backend using FastAPI and Google Gemini AI.

## Setup

1. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Add your Gemini API key to `.env`:
   ```
   GEMINI_API_KEY=your_actual_api_key
   ```

3. **Run the server**
   ```bash
   uvicorn main:app --reload
   ```

   Server will start at `http://127.0.0.1:8000`

## API Endpoints

### POST /resume
Generate ATS-friendly resume from user input.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@email.com",
  "phone": "+1-234-567-8900",
  "location": "New York, USA",
  "jobRole": "Software Engineer",
  "skills": "Python, JavaScript, React",
  "experience": "5 years at Tech Corp",
  "projects": "Built resume builder app",
  "education": "BS Computer Science",
  "certifications": "AWS Certified"
}
```

**Response:**
```json
{
  "resume": "Generated resume text..."
}
```

## Project Structure
```
backend/
├── app/
│   ├── models/
│   │   └── resume_input.py
│   ├── prompts/
│   │   └── resume_prompt.py
│   └── services/
│       └── resume.py
├── main.py
├── .env
└── requirements.txt
```
