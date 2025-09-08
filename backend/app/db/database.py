from sqlalchemy import create_engine, Column, Integer, String, Text, TIMESTAMP, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = f"postgresql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    file_name = Column(String(255), nullable=False)
    uploaded_at = Column(TIMESTAMP(timezone=True), server_default="CURRENT_TIMESTAMP")
    name = Column(String(255))
    email = Column(String(255))
    phone = Column(String(50))
    linkedin_url = Column(String(255))
    portfolio_url = Column(String(255))
    summary = Column(Text)
    work_experience = Column(JSON)
    education = Column(JSON)
    technical_skills = Column(JSON)
    soft_skills = Column(JSON)
    projects = Column(JSON)
    certifications = Column(JSON)
    resume_rating = Column(Integer)
    improvement_areas = Column(Text)
    upskill_suggestions = Column(JSON)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
