from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext
from pymongo import MongoClient
import os
from dotenv import load_dotenv
import uuid

load_dotenv()

app = FastAPI(title="Taplyzer API")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB Connection
MONGO_URL = os.environ.get('MONGO_URL', 'mongodb://localhost:27017/taplyzer')
client = MongoClient(MONGO_URL)
db = client.taplyzer

# Collections
users_collection = db.users
leads_collection = db.leads
cards_collection = db.cards
analytics_collection = db.analytics

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()
JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'taplyzer_secret_key_change_in_production_2024')
JWT_ALGORITHM = os.environ.get('JWT_ALGORITHM', 'HS256')
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.environ.get('ACCESS_TOKEN_EXPIRE_MINUTES', 30))

# Models
class UserRegister(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    company: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: Optional[str] = None
    interest: Optional[str] = "Standard"
    source: Optional[str] = "website"

class Lead(BaseModel):
    id: str
    name: str
    email: str
    phone: str
    company: Optional[str] = None
    interest: str
    source: str
    created_at: str
    status: str = "new"

class AnalyticsData(BaseModel):
    total_taps: int
    total_views: int
    total_leads: int
    conversion_rate: float
    leads_by_interest: dict
    taps_by_day: List[dict]

# Helper Functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, JWT_SECRET_KEY, algorithm=JWT_ALGORITHM)
    return encoded_jwt

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET_KEY, algorithms=[JWT_ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
        return email
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")

# Routes
@app.get("/api")
def read_root():
    return {"message": "Taplyzer API is running", "version": "1.0.0"}

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "database": "connected"}

# Authentication Routes
@app.post("/api/auth/register")
def register(user: UserRegister):
    # Check if user exists
    if users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user_id = str(uuid.uuid4())
    hashed_password = get_password_hash(user.password)
    
    user_data = {
        "id": user_id,
        "email": user.email,
        "password": hashed_password,
        "full_name": user.full_name,
        "company": user.company,
        "created_at": datetime.utcnow().isoformat(),
        "is_active": True
    }
    
    users_collection.insert_one(user_data)
    
    access_token = create_access_token(data={"sub": user.email})
    
    return {
        "message": "User registered successfully",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "email": user.email,
            "full_name": user.full_name
        }
    }

@app.post("/api/auth/login")
def login(user: UserLogin):
    db_user = users_collection.find_one({"email": user.email})
    
    if not db_user or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    access_token = create_access_token(data={"sub": user.email})
    
    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": db_user["id"],
            "email": db_user["email"],
            "full_name": db_user["full_name"]
        }
    }

# Lead Management Routes
@app.post("/api/leads")
def create_lead(lead: LeadCreate):
    lead_id = str(uuid.uuid4())
    
    lead_data = {
        "id": lead_id,
        "name": lead.name,
        "email": lead.email,
        "phone": lead.phone,
        "company": lead.company,
        "interest": lead.interest,
        "source": lead.source,
        "created_at": datetime.utcnow().isoformat(),
        "status": "new"
    }
    
    leads_collection.insert_one(lead_data)
    
    # Mock WhatsApp notification
    print(f"[MOCK WhatsApp] New lead received: {lead.name} - {lead.email}")
    
    # Track analytics
    analytics_collection.insert_one({
        "type": "lead_captured",
        "lead_id": lead_id,
        "timestamp": datetime.utcnow().isoformat()
    })
    
    return {
        "message": "Lead captured successfully",
        "lead_id": lead_id,
        "whatsapp_notification": "sent (mocked)"
    }

@app.get("/api/leads")
def get_leads(email: str = Depends(verify_token)):
    leads = list(leads_collection.find({}, {"_id": 0}).sort("created_at", -1))
    return {"leads": leads, "total": len(leads)}

@app.get("/api/leads/{lead_id}")
def get_lead(lead_id: str, email: str = Depends(verify_token)):
    lead = leads_collection.find_one({"id": lead_id}, {"_id": 0})
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead

# Analytics Routes
@app.get("/api/analytics")
def get_analytics(email: str = Depends(verify_token)):
    # Get total leads
    total_leads = leads_collection.count_documents({})
    
    # Mock analytics data
    total_taps = total_leads * 5  # Simulated
    total_views = total_leads * 3  # Simulated
    conversion_rate = (total_leads / total_taps * 100) if total_taps > 0 else 0
    
    # Leads by interest
    pipeline = [
        {"$group": {"_id": "$interest", "count": {"$sum": 1}}}
    ]
    leads_by_interest_data = list(leads_collection.aggregate(pipeline))
    leads_by_interest = {item["_id"]: item["count"] for item in leads_by_interest_data}
    
    # Taps by day (mock data for last 7 days)
    taps_by_day = []
    for i in range(6, -1, -1):
        date = datetime.utcnow() - timedelta(days=i)
        taps_by_day.append({
            "date": date.strftime("%Y-%m-%d"),
            "taps": (i + 1) * 2  # Mock data
        })
    
    return {
        "total_taps": total_taps,
        "total_views": total_views,
        "total_leads": total_leads,
        "conversion_rate": round(conversion_rate, 2),
        "leads_by_interest": leads_by_interest,
        "taps_by_day": taps_by_day
    }

# Card Management Routes
@app.post("/api/cards")
def create_card(email: str = Depends(verify_token)):
    user = users_collection.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    card_id = str(uuid.uuid4())
    card_data = {
        "id": card_id,
        "user_id": user["id"],
        "card_type": "standard",
        "created_at": datetime.utcnow().isoformat(),
        "is_active": True
    }
    
    cards_collection.insert_one(card_data)
    
    return {"message": "Card created successfully", "card_id": card_id}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
