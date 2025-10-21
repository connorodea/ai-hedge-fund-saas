from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime, timedelta
from typing import Dict, Any

from app.backend.database.connection import get_db
from app.backend.database.models import User, SubscriptionTier
from app.backend.routes.auth import get_current_user

router = APIRouter(prefix="/subscription", tags=["subscription"])

class SubscriptionUpdate(BaseModel):
    tier: SubscriptionTier

class PricingResponse(BaseModel):
    plans: Dict[str, Any]

@router.get("/pricing", response_model=PricingResponse)
def get_pricing():
    """Get current pricing plans"""
    plans = {
        "starter": {
            "name": "Starter",
            "price": 29,
            "currency": "USD",
            "interval": "month",
            "features": [
                "5 portfolio analyses per month",
                "Basic AI insights",
                "Email support",
                "Historical data access"
            ],
            "limits": {
                "monthly_analyses": 5,
                "data_retention_days": 30
            }
        },
        "professional": {
            "name": "Professional", 
            "price": 99,
            "currency": "USD",
            "interval": "month",
            "features": [
                "Unlimited portfolio analyses",
                "All 18 AI investor agents",
                "Advanced backtesting",
                "Priority support",
                "Real-time data feeds",
                "Custom risk parameters"
            ],
            "limits": {
                "monthly_analyses": -1,  # Unlimited
                "data_retention_days": 365
            },
            "popular": True
        },
        "enterprise": {
            "name": "Enterprise",
            "price": 299,
            "currency": "USD", 
            "interval": "month",
            "features": [
                "Everything in Professional",
                "Custom AI model training",
                "API access",
                "White-label solutions",
                "Dedicated account manager",
                "SLA guarantees",
                "Advanced compliance tools"
            ],
            "limits": {
                "monthly_analyses": -1,  # Unlimited
                "data_retention_days": -1,  # Unlimited
                "api_calls_per_month": 100000
            }
        }
    }
    
    return {"plans": plans}

@router.post("/upgrade")
def upgrade_subscription(
    subscription: SubscriptionUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Upgrade user subscription tier"""
    
    # Set usage limits based on new tier
    limits = {
        SubscriptionTier.STARTER: 5,
        SubscriptionTier.PROFESSIONAL: -1,  # Unlimited
        SubscriptionTier.ENTERPRISE: -1   # Unlimited
    }
    
    # Update user subscription
    current_user.subscription_tier = subscription.tier
    current_user.monthly_analyses_limit = limits[subscription.tier]
    current_user.monthly_analyses_used = 0  # Reset usage counter
    current_user.updated_at = datetime.utcnow()
    
    # If upgrading from trial, extend subscription
    if current_user.trial_ends_at and current_user.trial_ends_at > datetime.utcnow():
        # Convert trial to paid subscription
        current_user.trial_ends_at = None
        current_user.subscription_active = True
    
    db.commit()
    db.refresh(current_user)
    
    return {
        "message": f"Successfully upgraded to {subscription.tier.value}",
        "user": {
            "subscription_tier": current_user.subscription_tier,
            "monthly_analyses_limit": current_user.monthly_analyses_limit,
            "monthly_analyses_used": current_user.monthly_analyses_used
        }
    }

@router.get("/usage")
def get_usage_stats(
    current_user: User = Depends(get_current_user)
):
    """Get current user's usage statistics"""
    
    # Calculate days until trial ends
    trial_days_remaining = None
    if current_user.trial_ends_at:
        trial_end = current_user.trial_ends_at
        if trial_end > datetime.utcnow():
            trial_days_remaining = (trial_end - datetime.utcnow()).days
    
    return {
        "subscription_tier": current_user.subscription_tier,
        "monthly_analyses_used": current_user.monthly_analyses_used,
        "monthly_analyses_limit": current_user.monthly_analyses_limit,
        "trial_ends_at": current_user.trial_ends_at,
        "trial_days_remaining": trial_days_remaining,
        "subscription_active": current_user.subscription_active,
        "usage_percentage": (
            (current_user.monthly_analyses_used / current_user.monthly_analyses_limit * 100)
            if current_user.monthly_analyses_limit > 0 else 0
        )
    }

@router.post("/use-analysis")
def track_analysis_usage(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Track usage of an analysis (called when user runs an analysis)"""
    
    # Check if user has remaining analyses
    if (current_user.monthly_analyses_limit > 0 and 
        current_user.monthly_analyses_used >= current_user.monthly_analyses_limit):
        raise HTTPException(
            status_code=403,
            detail="Monthly analysis limit reached. Please upgrade your subscription."
        )
    
    # Check if trial has expired
    if (current_user.trial_ends_at and 
        current_user.trial_ends_at < datetime.utcnow() and
        not current_user.subscription_active):
        raise HTTPException(
            status_code=403,
            detail="Trial period has expired. Please upgrade to continue using the service."
        )
    
    # Increment usage counter
    current_user.monthly_analyses_used += 1
    current_user.updated_at = datetime.utcnow()
    
    db.commit()
    db.refresh(current_user)
    
    return {
        "message": "Analysis usage tracked",
        "remaining_analyses": (
            current_user.monthly_analyses_limit - current_user.monthly_analyses_used
            if current_user.monthly_analyses_limit > 0 else -1
        )
    }