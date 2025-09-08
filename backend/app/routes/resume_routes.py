from fastapi import APIRouter, UploadFile, File, HTTPException
from app.controllers import resume_controller

router = APIRouter()

@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    return await resume_controller.upload_resume(file)

@router.get("/")
async def get_resumes():
    return await resume_controller.get_all_resumes()

@router.get("/{resume_id}")
async def get_resume(resume_id: int):
    return await resume_controller.get_resume_by_id(resume_id)
