from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

from jobs import jobs
from database import students_collection


app = FastAPI(
    title="CareerPilot 2.0 API",
    description="AI-Powered Career Growth and Placement Readiness Platform",
    version="1.0.0"
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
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


# Student Profile Model
class StudentProfile(BaseModel):
    name: str
    education: str
    branch: str
    careerInterest: str
    careerGoal: str


# Home API
@app.get("/")
def home():
    return {
        "message": "Welcome to CareerPilot 2.0 Backend!",
        "status": "Running successfully"
    }


# Health Check API
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "project": "CareerPilot 2.0"
    }


# SAVE / UPDATE STUDENT PROFILE
@app.put("/profile/{student_id}")
def save_profile(student_id: str, profile: StudentProfile):

    students_collection.update_one(
        {"student_id": student_id},
        {
            "$set": {
                "student_id": student_id,
                **profile.model_dump()
            }
        },
        upsert=True
    )

    return {
        "status": "success",
        "message": "Profile saved successfully",
        "profile": {
            "student_id": student_id,
            **profile.model_dump()
        }
    }


# GET STUDENT PROFILE
@app.get("/profile/{student_id}")
def get_profile(student_id: str):

    profile = students_collection.find_one(
        {"student_id": student_id},
        {"_id": 0}
    )

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Student profile not found"
        )

    return {
        "status": "success",
        "profile": profile
    }


# JOB MATCHING API
@app.post("/match-jobs")
def match_jobs(preferences: JobPreferences):

    student_skills = {
        skill.strip().lower()
        for skill in preferences.skills
    }

    matched_jobs = []

    for job in jobs:

        # Calculate matching skills
        required_skills = {
            skill.lower()
            for skill in job["skills"]
        }

        matching_skills = student_skills.intersection(required_skills)

        missing_skills = required_skills - student_skills

        # Calculate match percentage
        if required_skills:
            match_percentage = round(
                (len(matching_skills) / len(required_skills)) * 100
            )
        else:
            match_percentage = 0

        # Filter by role
        if preferences.role.lower() not in job["title"].lower():
            continue

        matched_jobs.append({
            "id": job["id"],
            "title": job["title"],
            "company": job["company"],
            "location": job["location"],
            "workMode": job["workMode"],
            "requiredSkills": job["skills"],
            "matchingSkills": list(matching_skills),
            "missingSkills": list(missing_skills),
            "matchPercentage": match_percentage
        })

    # Sort jobs by highest match percentage
    matched_jobs.sort(
        key=lambda x: x["matchPercentage"],
        reverse=True
    )

    return {
        "status": "success",
        "totalJobs": len(matched_jobs),
        "matchedJobs": matched_jobs
    }