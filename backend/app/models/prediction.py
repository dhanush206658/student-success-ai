from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    
    prediction_date = Column(DateTime, default=datetime.utcnow)
    predicted_score = Column(Float)
    risk_level = Column(String)  # LOW, MEDIUM, HIGH
    risk_probability = Column(Float)
    model_version = Column(String)
    
    student = relationship("Student", backref="predictions")
