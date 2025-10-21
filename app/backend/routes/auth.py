from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
from pydantic import BaseModel, EmailStr
from typing import Optional

from app.backend.database.connection import get_db
from app.backend.database.models import User, SubscriptionTier

# Security configuration
SECRET_KEY = "your-secret-key-here"  # In production, use environment variable
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

router = APIRouter(prefix="/auth", tags=["authentication"])

class UserCreate(BaseModel):
    email: EmailStr
    name: str
    password: str
    subscription_tier: Optional[SubscriptionTier] = SubscriptionTier.STARTER

class UserResponse(BaseModel):
    id: int
    email: str
    name: str
    subscription_tier: SubscriptionTier
    is_active: bool
    trial_ends_at: Optional[datetime]
    monthly_analyses_used: int
    monthly_analyses_limit: int

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def get_user(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def authenticate_user(db: Session, email: str, password: str):
    user = get_user(db, email)
    if not user:
        return False
    if not verify_password(password, user.hashed_password):
        return False
    return user

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    user = get_user(db, email=email)
    if user is None:
        raise credentials_exception
    return user

@router.post("/register", response_model=Token)
def register_user(user: UserCreate, db: Session = Depends(get_db)):
    db_user = get_user(db, email=user.email)
    if db_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )
    
    # Set usage limits based on subscription tier
    limits = {
        SubscriptionTier.STARTER: 5,
        SubscriptionTier.PROFESSIONAL: -1,  # Unlimited
        SubscriptionTier.ENTERPRISE: -1   # Unlimited
    }
    
    # Create trial period (14 days)
    trial_end = datetime.utcnow() + timedelta(days=14)
    
    hashed_password = get_password_hash(user.password)
    db_user = User(
        email=user.email,
        name=user.name,
        hashed_password=hashed_password,
        subscription_tier=user.subscription_tier,
        monthly_analyses_limit=limits[user.subscription_tier],
        trial_ends_at=trial_end
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    user_response = UserResponse(
        id=db_user.id,
        email=db_user.email,
        name=db_user.name,
        subscription_tier=db_user.subscription_tier,
        is_active=db_user.is_active,
        trial_ends_at=db_user.trial_ends_at,
        monthly_analyses_used=db_user.monthly_analyses_used,
        monthly_analyses_limit=db_user.monthly_analyses_limit
    )
    
    return {"access_token": access_token, "token_type": "bearer", "user": user_response}

@router.post("/token", response_model=Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    user_response = UserResponse(
        id=user.id,
        email=user.email,
        name=user.name,
        subscription_tier=user.subscription_tier,
        is_active=user.is_active,
        trial_ends_at=user.trial_ends_at,
        monthly_analyses_used=user.monthly_analyses_used,
        monthly_analyses_limit=user.monthly_analyses_limit
    )
    
    return {"access_token": access_token, "token_type": "bearer", "user": user_response}

@router.get("/me", response_model=UserResponse)
def read_users_me(current_user: User = Depends(get_current_user)):
    return UserResponse(
        id=current_user.id,
        email=current_user.email,
        name=current_user.name,
        subscription_tier=current_user.subscription_tier,
        is_active=current_user.is_active,
        trial_ends_at=current_user.trial_ends_at,
        monthly_analyses_used=current_user.monthly_analyses_used,
        monthly_analyses_limit=current_user.monthly_analyses_limit
    )