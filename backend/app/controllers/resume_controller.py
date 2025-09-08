from fastapi import UploadFile, HTTPException
from sqlalchemy.orm import Session
from app.db.database import SessionLocal, Resume
from app.services.analysis_service import extract_text_from_pdf, analyze_resume_with_gemini
import os
import tempfile
import asyncio

async def upload_resume(file: UploadFile):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")
    
    with tempfile.NamedTemporaryFile(delete=False, suffix='.pdf') as temp_file:
        content = await file.read()
        temp_file.write(content)
        temp_path = temp_file.name
    
    try:
        # Run CPU-intensive tasks in thread pool
        loop = asyncio.get_event_loop()
        resume_text = await loop.run_in_executor(None, extract_text_from_pdf, temp_path)
        if not resume_text:
            raise HTTPException(status_code=400, detail="Could not extract text from PDF. The file might be corrupted or contain only images.")
        
        analysis = await loop.run_in_executor(None, analyze_resume_with_gemini, resume_text)

        # analysis may contain: { "gemini_parsed": {...} } or { "gemini_parsed": None, "raw_response": "..." } or { "error": "..." }
        parsed = analysis.get("gemini_parsed")
        raw_response = analysis.get("raw_response")
        error_message = analysis.get("error")

        db = SessionLocal()

        # Prepare values to save to DB. If parsed is None, persist raw response into summary so UI can show it.
        if parsed:
            # Normalize resume_rating to integer when saving (DB column is Integer)
            rr = parsed.get('resume_rating')
            try:
                rr_int = int(round(float(rr))) if rr is not None else None
            except Exception:
                rr_int = None

            new_resume = Resume(
                file_name=file.filename,
                summary=parsed.get('summary') or raw_response or None,
                name=parsed.get('name'),
                email=parsed.get('email'),
                phone=parsed.get('phone'),
                linkedin_url=parsed.get('linkedin_url'),
                portfolio_url=parsed.get('portfolio_url'),
                work_experience=parsed.get('work_experience') or [],
                education=parsed.get('education') or [],
                technical_skills=parsed.get('technical_skills') or [],
                soft_skills=parsed.get('soft_skills') or [],
                projects=None,
                certifications=None,
                resume_rating=rr_int,
                improvement_areas=parsed.get('improvement_areas') or None,
                upskill_suggestions=parsed.get('upskill_suggestions') or []
            )
        else:
            # No parsed JSON—store raw response or error in summary
            new_resume = Resume(
                file_name=file.filename,
                summary=raw_response or error_message or "",
                name=None,
                email=None,
                phone=None,
                linkedin_url=None,
                portfolio_url=None,
                work_experience=None,
                education=None,
                technical_skills=None,
                soft_skills=None,
                projects=None,
                certifications=None,
                resume_rating=None,
                improvement_areas=None,
                upskill_suggestions=None
            )
        db.add(new_resume)
        db.commit()
        db.refresh(new_resume)
        
        if error_message and not parsed:
            return {"id": new_resume.id, "error": error_message}
        else:
            return {"id": new_resume.id, "message": "Resume uploaded and analyzed successfully"}
            
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")
    finally:
        if os.path.exists(temp_path):
            os.unlink(temp_path)

async def get_all_resumes():
    db = SessionLocal()
    try:
        resumes = db.query(Resume).all()
        return [{"id": r.id, "file_name": r.file_name, "uploaded_at": r.uploaded_at, "name": r.name, "email": r.email, "resume_rating": r.resume_rating} for r in resumes]
    finally:
        db.close()

async def get_resume_by_id(resume_id: int):
    db = SessionLocal()
    try:
        resume = db.query(Resume).filter(Resume.id == resume_id).first()
        if not resume:
            raise HTTPException(status_code=404, detail="Resume not found")
        # Assemble gemini_parsed object so frontend can access a consistent shape
        gemini_parsed = {
            "name": resume.name,
            "email": resume.email,
            "phone": resume.phone,
            "linkedin_url": resume.linkedin_url,
            "portfolio_url": resume.portfolio_url,
            "summary": resume.summary,
            "work_experience": resume.work_experience or [],
            "education": resume.education or [],
            "technical_skills": resume.technical_skills or [],
            "soft_skills": resume.soft_skills or [],
            "resume_rating": resume.resume_rating,
            "improvement_areas": resume.improvement_areas,
            "upskill_suggestions": resume.upskill_suggestions or []
        }

        return {
            "id": resume.id,
            "file_name": resume.file_name,
            "uploaded_at": resume.uploaded_at,
            "name": resume.name,
            "email": resume.email,
            "phone": resume.phone,
            "linkedin_url": resume.linkedin_url,
            "portfolio_url": resume.portfolio_url,
            "summary": resume.summary,
            "work_experience": resume.work_experience,
            "education": resume.education,
            "technical_skills": resume.technical_skills,
            "soft_skills": resume.soft_skills,
            "projects": resume.projects,
            "certifications": resume.certifications,
            "resume_rating": resume.resume_rating,
            "improvement_areas": resume.improvement_areas,
            "upskill_suggestions": resume.upskill_suggestions,
            "gemini_parsed": gemini_parsed
        }
    finally:
        db.close()
