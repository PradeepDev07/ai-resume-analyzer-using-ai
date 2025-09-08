import pdfplumber
import google.generativeai as genai
import json
import os
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv('GOOGLE_API_KEY'))

def extract_text_from_pdf(file_path):
    try:
        with pdfplumber.open(file_path) as pdf:
            text = ""
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
            return text.strip()
    except Exception as e:
        raise Exception(f"PDF extraction failed: {str(e)}")

def normalize_parsed(parsed):
    """Normalize a parsed dict into the consistent schema expected by the frontend."""
    clean = {}
    # Basic contact / metadata
    clean['name'] = parsed.get('name') if parsed.get('name') is not None else None
    clean['email'] = parsed.get('email') if parsed.get('email') is not None else None
    clean['phone'] = parsed.get('phone') if parsed.get('phone') is not None else None
    clean['linkedin_url'] = parsed.get('linkedin_url') if parsed.get('linkedin_url') is not None else None
    clean['portfolio_url'] = parsed.get('portfolio_url') if parsed.get('portfolio_url') is not None else None

    # Summary
    clean['summary'] = parsed.get('summary') if parsed.get('summary') is not None else None

    # Work experience: expect list of objects
    we = parsed.get('work_experience') or []
    if isinstance(we, list):
        normalized_we = []
        for item in we:
            if not isinstance(item, dict):
                continue
            normalized_we.append({
                'role': item.get('role') or None,
                'company': item.get('company') or None,
                'duration': item.get('duration') or None,
                'description': item.get('description') if isinstance(item.get('description'), list) else ([item.get('description')] if item.get('description') else [])
            })
        clean['work_experience'] = normalized_we
    else:
        clean['work_experience'] = []

    # Education
    ed = parsed.get('education') or []
    if isinstance(ed, list):
        normalized_ed = []
        for e in ed:
            if not isinstance(e, dict):
                continue
            normalized_ed.append({
                'degree': e.get('degree') or None,
                'institution': e.get('institution') or None,
                'graduation_year': str(e.get('graduation_year')) if e.get('graduation_year') is not None else None
            })
        clean['education'] = normalized_ed
    else:
        clean['education'] = []

    # Skills lists
    clean['technical_skills'] = parsed.get('technical_skills') if isinstance(parsed.get('technical_skills'), list) else (parsed.get('technical_skills') and [parsed.get('technical_skills')] or [])
    clean['soft_skills'] = parsed.get('soft_skills') if isinstance(parsed.get('soft_skills'), list) else (parsed.get('soft_skills') and [parsed.get('soft_skills')] or [])

    # resume_rating normalization as a number between 1 and 10 (or None)
    rr = parsed.get('resume_rating')
    final_rr = None
    if isinstance(rr, (int, float)):
        final_rr = float(rr)
    elif isinstance(rr, str):
        try:
            final_rr = float(rr)
        except Exception:
            final_rr = None
    clean['resume_rating'] = final_rr

    # Improvement areas and suggestions
    clean['improvement_areas'] = parsed.get('improvement_areas') or parsed.get('areas_for_improvement') or None
    clean['upskill_suggestions'] = parsed.get('upskill_suggestions') if isinstance(parsed.get('upskill_suggestions'), list) else (parsed.get('upskill_suggestions') and [parsed.get('upskill_suggestions')] or [])

    return clean


def analyze_resume_with_gemini(resume_text):

    # Build prompt without using an f-string so braces in the JSON schema are passed literally
    prompt = (
        "You are an expert technical recruiter and career coach. Analyze the following resume text and extract the information into a valid JSON object. "
        "The JSON object must conform to the following structure, and all fields must be populated. Do not include any text or markdown formatting before or after the JSON object.\n\n"
        "Resume Text:\n"
        + resume_text +
        "\n\nJSON Structure:\n"
        '{\n'
        '  "name": "string | null",\n'
        '  "email": "string | null",\n'
        '  "phone": "string | null",\n'
        '  "linkedin_url": "string | null",\n'
        '  "portfolio_url": "string | null",\n'
        '  "summary": "string | null",\n'
        '  "work_experience": [{ "role": "string", "company": "string", "duration": "string", "description": ["string"] }],\n'
        '  "education": [{ "degree": "string", "institution": "string", "graduation_year": "string" }],\n'
        '  "technical_skills": ["string"],\n'
        '  "soft_skills": ["string"],\n'
        '  "resume_rating": "number (1-10)",\n'
        '  "improvement_areas": "string",\n'
        '  "upskill_suggestions": ["string"]\n'
        '}\n\n'
        'Be precise and return valid JSON.\n'
    )
    try:
        # Try Gemini 2.0 Flash first, fallback to 1.5 Flash
        try:
            model = genai.GenerativeModel('gemini-2.0-flash-exp')
        except Exception:
            # fallback model
            model = genai.GenerativeModel('gemini-1.5-flash')

        response = model.generate_content(prompt)
        response_text = response.text.strip()

        # Attempt to parse the model output as JSON. If parsing fails, return the raw text under 'raw_response'.
        try:
            parsed = json.loads(response_text)
        except json.JSONDecodeError:
            return {"gemini_parsed": None, "raw_response": response_text}

        # Normalize and return
        return {"gemini_parsed": normalize_parsed(parsed)}
    except Exception as e:
        return {"error": f"Gemini API connection failed: {str(e)}"}
