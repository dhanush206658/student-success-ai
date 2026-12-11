from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    department = Column(String)
    section = Column(String)
    semester = Column(Integer)
    
    # Current Stats (Updated periodically)
    attendance_percentage = Column(Float, default=0.0)
    previous_semester_marks = Column(Float, default=0.0)
    internal_exam_marks = Column(Float, default=0.0)
    assignment_completion_percentage = Column(Float, default=0.0)
    
    user = relationship("User", backref="student_profile")
