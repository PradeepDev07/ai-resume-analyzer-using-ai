import json
import importlib.util
from pathlib import Path


module_path = Path(__file__).parent.parent / 'app' / 'services' / 'analysis_service.py'
spec = importlib.util.spec_from_file_location('analysis_service_test', str(module_path))
module = importlib.util.module_from_spec(spec)
with open(module_path) as f:
    source = f.read()

# Neutralize heavy external dependencies so pytest can run in CI without secrets
source = source.replace("import pdfplumber\n", "pdfplumber = None\n")
source = source.replace("import google.generativeai as genai\n", "genai = None\n")
source = source.replace("from dotenv import load_dotenv\n", "load_dotenv = lambda: None\n")
source = source.replace("load_dotenv()\n", "# load_dotenv noop in test shim\n")
source = source.replace("genai.configure(api_key=os.getenv('GOOGLE_API_KEY'))\n", "# genai.configure noop in test shim\n")

exec(source, module.__dict__)

normalize_parsed = module.normalize_parsed


def sample_parsed_payload():
    return {
        "name": "Pradeep M",
        "email": "pradeep.m.developer@gmail.com",
        "phone": "+91 9361401471",
        "linkedin_url": "www.linkedin.com/in/pradeep-m07",
        "portfolio_url": None,
        "summary": "Motivated B.Sc. Computer Science graduate with a strong foundation in programming and problem-solving...",
        "work_experience": [
            {
                "role": "Intern",
                "company": "Scode Software Solution",
                "duration": None,
                "description": [
                    "Gained hands-on experience in UI/UX design, including prototyping and user research.",
                    "Enhanced UI/UX design model efficiency by 10%, improving user experience and interface responsiveness"
                ]
            }
        ],
        "education": [
            {"degree": "Bachelor’s degree in Computer Science", "institution": "St. Joseph’s College of Arts & Science (Autonomous), Cuddalore", "graduation_year": "2022 - Present"}
        ],
        "technical_skills": ["HTML5", "CSS", "JavaScript"],
        "soft_skills": ["Team Collaboration", "Problem-Solving"],
        "resume_rating": 6,
        "improvement_areas": "Quantify achievements with metrics whenever possible.",
        "upskill_suggestions": ["Advanced JavaScript frameworks", "Cloud computing"]
    }


def test_normalize_parsed_basic():
    parsed = sample_parsed_payload()
    normalized = normalize_parsed(parsed)
    assert isinstance(normalized, dict)
    assert 'name' in normalized and normalized['name'] == 'Pradeep M'
    assert isinstance(normalized.get('technical_skills'), list)
    # numeric rating should be normalized to float
    assert float(normalized.get('resume_rating')) == 6.0
