import json
from typing import Any, List, Union
from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env", env_ignore_empty=True, extra="ignore"
    )

    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "TaskFlow Manager"
    
    # CORS Origins parsing
    BACKEND_CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]

    @field_validator("BACKEND_CORS_ORIGINS", mode="before")
    @classmethod
    def assemble_cors_origins(cls, v: Union[str, List[str]]) -> Union[List[str], str]:
        if isinstance(v, str) and not v.startswith("["):
            return [i.strip() for i in v.split(",")]
        elif isinstance(v, (list, str)):
            try:
                # Handle JSON strings like '["http://localhost:3000"]'
                if isinstance(v, str):
                    return json.loads(v)
                return v
            except Exception:
                raise ValueError(f"Could not parse CORS origins: {v}")
        return v

    # PostgreSQL config
    DATABASE_URL: str = "postgresql://postgres:postgres@db:5432/Task_Manager"


settings = Settings()
