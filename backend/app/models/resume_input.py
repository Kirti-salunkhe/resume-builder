from pydantic import BaseModel
from typing import Optional

class ResumeInput(BaseModel):
    name: str
    email: str
    phone: str
    location: str
    jobRole: str
    skills: str
    experience: str
    projects: str
    education: str
    certifications: Optional[str] = ""