from fastapi import APIRouter, HTTPException, Request, Response, Depends
from fastapi.responses import RedirectResponse
from pydantic import BaseModel
from typing import Optional
import os
import jwt
import httpx
from datetime import datetime, timezone, timedelta
from database import db
from models import AdminUser

router = APIRouter(prefix="/api/auth", tags=["Auth"])

# Google OAuth configuration
GOOGLE_CLIENT_ID = os.environ.get('GOOGLE_CLIENT_ID')
GOOGLE_CLIENT_SECRET = os.environ.get('GOOGLE_CLIENT_SECRET')
JWT_SECRET = os.environ.get('JWT_SECRET', 'your-super-secret-key-change-in-production')
FRONTEND_URL = os.environ.get('FRONTEND_URL', 'http://localhost:3000')
BACKEND_URL = os.environ.get('BACKEND_URL', 'http://localhost:8001')

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict

class UserInfo(BaseModel):
    id: str
    email: str
    name: str
    picture: Optional[str] = None
    role: str

async def get_current_admin(request: Request) -> AdminUser:
    """Dependency to get current authenticated admin user"""
    auth_header = request.headers.get('Authorization')
    if not auth_header or not auth_header.startswith('Bearer '):
        raise HTTPException(status_code=401, detail="Não autenticado")
    
    token = auth_header.split(' ')[1]
    
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=['HS256'])
        email = payload.get('email')
        if not email:
            raise HTTPException(status_code=401, detail="Token inválido")
        
        # Check if user is admin
        admin = await db.admin_users.find_one({"email": email}, {"_id": 0})
        if not admin:
            raise HTTPException(status_code=403, detail="Acesso negado - não é administrador")
        
        return AdminUser(**admin)
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expirado")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token inválido")

@router.get("/login")
async def google_login(request: Request):
    """Redirect to Google OAuth login"""
    if not GOOGLE_CLIENT_ID:
        raise HTTPException(status_code=500, detail="Google OAuth não configurado")
    
    redirect_uri = f"{BACKEND_URL}/api/auth/callback"
    scope = "openid email profile"
    
    google_auth_url = (
        f"https://accounts.google.com/o/oauth2/v2/auth?"
        f"client_id={GOOGLE_CLIENT_ID}&"
        f"redirect_uri={redirect_uri}&"
        f"response_type=code&"
        f"scope={scope}&"
        f"access_type=offline"
    )
    
    return RedirectResponse(url=google_auth_url)

@router.get("/callback")
async def google_callback(code: str, request: Request):
    """Handle Google OAuth callback"""
    if not GOOGLE_CLIENT_ID or not GOOGLE_CLIENT_SECRET:
        raise HTTPException(status_code=500, detail="Google OAuth não configurado")
    
    redirect_uri = f"{BACKEND_URL}/api/auth/callback"
    
    # Exchange code for tokens
    async with httpx.AsyncClient() as client:
        token_response = await client.post(
            "https://oauth2.googleapis.com/token",
            data={
                "code": code,
                "client_id": GOOGLE_CLIENT_ID,
                "client_secret": GOOGLE_CLIENT_SECRET,
                "redirect_uri": redirect_uri,
                "grant_type": "authorization_code"
            }
        )
        
        if token_response.status_code != 200:
            return RedirectResponse(url=f"{FRONTEND_URL}/admin/login?error=auth_failed")
        
        tokens = token_response.json()
        access_token = tokens.get('access_token')
        
        # Get user info
        user_response = await client.get(
            "https://www.googleapis.com/oauth2/v2/userinfo",
            headers={"Authorization": f"Bearer {access_token}"}
        )
        
        if user_response.status_code != 200:
            return RedirectResponse(url=f"{FRONTEND_URL}/admin/login?error=user_info_failed")
        
        user_info = user_response.json()
    
    email = user_info.get('email')
    name = user_info.get('name', email.split('@')[0])
    picture = user_info.get('picture')
    
    # Check if user is authorized admin
    admin = await db.admin_users.find_one({"email": email})
    
    if not admin:
        # Check if this is the first user (make them super_admin)
        admin_count = await db.admin_users.count_documents({})
        if admin_count == 0:
            # First user becomes super_admin
            admin_user = AdminUser(
                email=email,
                name=name,
                picture=picture,
                role="super_admin"
            )
            doc = admin_user.model_dump()
            doc['created_at'] = doc['created_at'].isoformat()
            await db.admin_users.insert_one(doc)
            admin = doc
        else:
            return RedirectResponse(url=f"{FRONTEND_URL}/admin/login?error=not_authorized")
    else:
        # Update user info on login
        await db.admin_users.update_one(
            {"email": email},
            {"$set": {
                "name": name,
                "picture": picture,
                "last_login": datetime.now(timezone.utc).isoformat()
            }}
        )
        admin = await db.admin_users.find_one({"email": email}, {"_id": 0})
    
    # Generate JWT token
    token_payload = {
        "email": email,
        "name": name,
        "role": admin.get('role', 'admin'),
        "exp": datetime.now(timezone.utc) + timedelta(days=7)
    }
    jwt_token = jwt.encode(token_payload, JWT_SECRET, algorithm='HS256')
    
    # Redirect to frontend with token
    return RedirectResponse(url=f"{FRONTEND_URL}/admin/callback?token={jwt_token}")

@router.get("/me", response_model=UserInfo)
async def get_current_user(admin: AdminUser = Depends(get_current_admin)):
    """Get current authenticated user info"""
    return UserInfo(
        id=admin.id,
        email=admin.email,
        name=admin.name,
        picture=admin.picture,
        role=admin.role
    )

@router.post("/logout")
async def logout():
    """Logout user (client should clear token)"""
    return {"message": "Logout bem-sucedido"}
