from fastapi import FastAPI
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app
app = FastAPI(
    title="ACAF API",
    description="API para o website da Associação Cultural Amendoeiras em Flor",
    version="1.0.0"
)

# Import routers
from routes.public import router as public_router
from routes.admin import router as admin_router
from auth import router as auth_router

# Include routers
app.include_router(public_router)
app.include_router(admin_router)
app.include_router(auth_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.get("/api/")
async def root():
    return {"message": "ACAF API v1.0.0"}

@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}

# Import database client for shutdown
from database import client

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
