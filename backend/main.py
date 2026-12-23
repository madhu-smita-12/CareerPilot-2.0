from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(
    title="CareerPilot 2.0 API",
    description="AI-Powered Career Growth and Placement Readiness Platform",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Student Job Preferences Model
class JobPreferences(BaseModel):
    role: str
    domain: str
    experience: str
    location: str = ""
    workMode: str = "Any"
    skills: List[str] = []


@app.get("/")
def home():
    return {
        "message": "Welcome to CareerPilot 2.0 Backend!",
        "status": "Running successfully"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "project": "CareerPilot 2.0"
    }


# Job Matching API
@app.post("/match-jobs")
def match_jobs(preferences: JobPreferences):

    return {
        "message": "Job preferences received successfully!",
        "student_preferences": preferences,
        "status": "success"
    }