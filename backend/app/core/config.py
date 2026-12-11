import os
from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List, Union

class Settings(BaseSettings):
    PROJECT_NAME: str = "EduInsight AI"
    ENVIRONMENT: str = "development"
    
    # CORS
    CORS_ORIGINS: str = "http://localhost:5173"

    # Database
    DATABASE_URL: str = "postgresql://user:password@localhost:5432/eduinsight"

    # JWT Authentication
    JWT_SECRET: str = "supersecretkeythatshouldbechangedinproduction"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    # ML
    ML_MODEL_PATH: str = "../ml/models/student-risk-v1/model.pkl"

    model_config = SettingsConfigDict(
        env_file=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))), ".env"), 
        env_file_encoding="utf-8", 
        extra="ignore"
    )
settings = Settings()
