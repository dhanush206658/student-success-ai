import os
import sys

# Add backend to sys path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.core.database import SessionLocal
from app.models.user import User, UserRole
from app.core.security import get_password_hash

def init_db():
    db = SessionLocal()
    
    # Check if admin already exists
    user = db.query(User).filter(User.email == "admin@eduinsight.ai").first()
    if not user:
        admin_user = User(
            email="admin@eduinsight.ai",
            hashed_password=get_password_hash("admin123"),
            full_name="System Admin",
            role=UserRole.ADMIN,
            is_active=True
        )
        db.add(admin_user)
        db.commit()
        print("Admin user created successfully!")
    else:
        print("Admin user already exists.")
        
    db.close()

if __name__ == "__main__":
    init_db()
