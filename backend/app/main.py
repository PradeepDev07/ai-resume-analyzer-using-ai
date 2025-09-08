from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import resume_routes
from app.routes import admin_routes

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume_routes.router, prefix="/api/resumes")
app.include_router(admin_routes.router, prefix="/api/admin")

@app.get("/")
def root():
    return {"message": "Resume Analyzer API with FastAPI"}
