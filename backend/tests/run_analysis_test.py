from app.services.analysis_service import normalize_parsed

# Canned parsed response (mimics model JSON output)
sample_parsed = {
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

if __name__ == '__main__':
    normalized = normalize_parsed(sample_parsed)
    print('Normalized output:')
    import json
    print(json.dumps(normalized, indent=2))
    # Basic assertions
    assert isinstance(normalized, dict)
    assert 'name' in normalized
    assert isinstance(normalized.get('technical_skills'), list)
    assert isinstance(normalized.get('work_experience'), list)
    print('All checks passed')
