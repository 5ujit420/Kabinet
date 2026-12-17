from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )

    app_name: str = "Awesome API"
    secret_key: str
    algorithm: str
    access_token_expire_minutes: int
    database_url: str
    cors_allowed_origins: list[str] = ["*"]
    rate_limit_per_minute: int = 60


settings = Settings()
