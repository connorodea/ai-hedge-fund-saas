from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import logging

# Direct imports to avoid loading all routes
import sys
import os
sys.path.append(os.path.dirname(__file__))
from app.backend.database.connection import engine
from app.backend.database.models import Base

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="AI Hedge Fund API", description="Backend API for AI Hedge Fund", version="0.1.0")

# Initialize database tables (this is safe to run multiple times)
Base.metadata.create_all(bind=engine)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],  # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include only our new routes for now
app.include_router(auth_router)
app.include_router(subscription_router)

@app.get("/")
def read_root():
    return {"message": "AI Hedge Fund API - SaaS Version", "version": "0.1.0"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}