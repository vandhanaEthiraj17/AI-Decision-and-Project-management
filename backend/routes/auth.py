from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel
from models.user import UserCreate, UserInDB, Token
from services.auth_service import get_password_hash, verify_password, create_access_token
from database.mongodb import get_database
from motor.motor_asyncio import AsyncIOMotorDatabase
import random
import string
import uuid
from services.email_service import send_otp_email

router = APIRouter(prefix="/auth", tags=["auth"])

class VerifyOTPRequest(BaseModel):
    email: str
    otp: str

class SocialLoginRequest(BaseModel):
    email: str
    provider: str

@router.post("/register", response_model=dict)
async def register(user: UserCreate, db: AsyncIOMotorDatabase = Depends(get_database)):
    # Check if username exists
    if await db.users.find_one({"username": user.username}):
        raise HTTPException(status_code=400, detail="Username already registered")
        
    # Check if email exists
    if await db.users.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user.password)
    user_dict = user.dict()
    del user_dict["password"]
    
    # Simulate OTP email layer
    otp = ''.join(random.choices(string.digits, k=6))
    
    user_dict["hashed_password"] = hashed_password
    user_dict["is_verified"] = False
    user_dict["otp"] = otp
    
    await db.users.insert_one(user_dict)
    
    # Send email asynchronously
    await send_otp_email(user.email, otp)
    
    return {
        "message": "Verification code sent to email", 
        "email": user.email
    }

@router.post("/provider")
async def provider_login(data: SocialLoginRequest, db: AsyncIOMotorDatabase = Depends(get_database)):
    user = await db.users.find_one({"email": data.email})
    
    if not user:
        # Auto create verified user for social login
        username = data.email.split("@")[0] + "_" + str(uuid.uuid4())[:4]
        hashed_password = get_password_hash(str(uuid.uuid4()))  # Random impossible password
        user_dict = {
            "username": username,
            "email": data.email,
            "full_name": username,
            "role": "User",
            "hashed_password": hashed_password,
            "is_verified": True,
            "otp": None
        }
        await db.users.insert_one(user_dict)
        user = await db.users.find_one({"email": data.email})
        
    access_token = create_access_token(data={"sub": user["username"]})
    user_data = {"username": user["username"], "email": user["email"], "role": user.get("role", "User")}
    
    return {"access_token": access_token, "token_type": "bearer", "user": user_data}

@router.post("/verify")
async def verify_otp(req: VerifyOTPRequest, db: AsyncIOMotorDatabase = Depends(get_database)):
    user = await db.users.find_one({"email": req.email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    if user.get("is_verified", False):
        raise HTTPException(status_code=400, detail="Account is already verified")
        
    if user.get("otp") != req.otp:
        raise HTTPException(status_code=400, detail="Invalid verification code")
        
    await db.users.update_one(
        {"email": req.email}, 
        {"$set": {"is_verified": True, "otp": None}}
    )
    
    access_token = create_access_token(data={"sub": user["username"]})
    user_data = {"username": user["username"], "email": user["email"], "role": user.get("role", "User")}
    
    return {
        "message": "Email verified successfully.",
        "access_token": access_token, 
        "token_type": "bearer", 
        "user": user_data
    }

@router.post("/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: AsyncIOMotorDatabase = Depends(get_database)):
    # Check for username or email logic
    user = await db.users.find_one({"$or": [{"username": form_data.username}, {"email": form_data.username}]})
    
    if not user or not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username/email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
        
    if not user.get("is_verified", False):
         raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account not verified. Please verify your email via the OTP sent.",
        )
    
    access_token = create_access_token(data={"sub": user["username"]})
    user_data = {"username": user["username"], "email": user["email"], "role": user.get("role", "User")}
    return {"access_token": access_token, "token_type": "bearer", "user": user_data}
