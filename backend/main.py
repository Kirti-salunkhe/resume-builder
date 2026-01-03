from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.services import resume
from dotenv import load_dotenv
from app.models.resume_input import ResumeInput
import os

load_dotenv()

app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/resume")
def generate_resume(resume_input: ResumeInput):
    response=resume.generate_resume(resume_input)
    return {"resume":response}
