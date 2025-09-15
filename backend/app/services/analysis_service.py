import os
import json
import pdfplumber
import google.generativeai as genai
from dotenv import load_dotenv


# Load environment variables
load_dotenv()
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))


def extract_text_from_pdf(file_path: str) -> str:
    """Extract all text from a PDF file."""
    try:
        with pdfplumber.open(file_path) as pdf:
            text = "\n".join(
                page.extract_text() or "" for page in pdf.pages
            )
        return text.strip()
    except Exception as e:
        raise Exception(f"PDF extraction failed: {str(e)}")


def normalize_parsed(parsed: dict) -> dict:
    """Normalize a parsed dict into a consistent schema for the frontend."""
    clean = {
        "name": parsed.get("name"),
        "email": parsed.get("email"),
        "phone": parsed.get("phone"),
        "linkedin_url": parsed.get("linkedin_url"),
        "portfolio_url": parsed.get("portfolio_url"),
        "summary": parsed.get("summary"),

        "work_experience": [
            {
                "role": item.get("role"),
                "company": item.get("company"),
                "duration": item.get("duration"),
                "description": (
                    item.get("description") if isinstance(item.get("description"), list)
                    else [item.get("description")] if item.get("description") else []
                )
            }
            for item in (parsed.get("work_experience") or [])
            if isinstance(item, dict)
        ],

        "education": [
            {
                "degree": e.get("degree"),
                "institution": e.get("institution"),
                "graduation_year": str(e.get("graduation_year")) if e.get("graduation_year") else None
            }
            for e in (parsed.get("education") or [])
            if isinstance(e, dict)
        ],

        "technical_skills": (
            parsed.get("technical_skills") if isinstance(parsed.get("technical_skills"), list)
            else [parsed.get("technical_skills")] if parsed.get("technical_skills") else []
        ),
        "soft_skills": (
            parsed.get("soft_skills") if isinstance(parsed.get("soft_skills"), list)
            else [parsed.get("soft_skills")] if parsed.get("soft_skills") else []
        ),
    }

    # Resume rating
    rr = parsed.get("resume_rating")
    try:
        clean["resume_rating"] = float(rr) if rr is not None else None
    except (ValueError, TypeError):
        clean["resume_rating"] = None

    clean["improvement_areas"] = (
        parsed.get("improvement_areas") or parsed.get("areas_for_improvement")
    )
    clean["upskill_suggestions"] = (
        parsed.get("upskill_suggestions") if isinstance(parsed.get("upskill_suggestions"), list)
        else [parsed.get("upskill_suggestions")] if parsed.get("upskill_suggestions") else []
    )

    return clean


def safe_json_loads(text: str) -> dict:
    """Remove markdown fences and safely parse JSON."""
    cleaned = (
        text.strip()
        .removeprefix("```json")
        .removeprefix("```")
        .removesuffix("```")
        .strip()
    )
    return json.loads(cleaned)


def analyze_resume_with_gemini(resume_text: str) -> dict:
    """Analyze a resume with Gemini AI and return structured JSON."""
    prompt = f"""
You are an expert technical recruiter and career coach. 
Analyze the following resume text and extract the information into a valid JSON object. 
The JSON object must conform to the following structure (fill all fields). 
Do not include any extra text or markdown formatting.

Resume Text:
{resume_text}

Expected JSON format:
{{
  "name": "...",
  "email": "...",
  "core_skills": ["java", "react"],
  "soft_skills": ["hardworking", "team player"],
  "resume_rating": 8,
  "improvement_areas": "...",
  "upskill_suggestions": ["...", "..."]
}}
Return valid JSON only.
"""

    try:
        # Use Gemini (try latest model first, fallback if needed)
        try:
            model = genai.GenerativeModel("gemini-2.0-flash-exp")
        except Exception:
            model = genai.GenerativeModel("gemini-1.5-flash")

        response = model.generate_content(prompt)
        response_text = response.text.strip()

        # Always clean and parse
        try:
            parsed = safe_json_loads(response_text)
        except json.JSONDecodeError:
            return {"gemini_parsed": None, "raw_response": response_text}

        return {"gemini_parsed": normalize_parsed(parsed)}

    except Exception as e:
        return {"error": f"Gemini API connection failed: {str(e)}"}
