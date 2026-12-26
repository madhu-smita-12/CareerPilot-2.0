import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL")

if not MONGODB_URL:
    raise ValueError("MONGODB_URL is missing from .env file")

client = MongoClient(
    MONGODB_URL,
    serverSelectionTimeoutMS=5000
)

try:
    client.admin.command("ping")
    print("MongoDB connected successfully!")

except Exception as error:
    print("MongoDB connection failed:", error)

db = client["careerpilot"]
students_collection = db["students"]