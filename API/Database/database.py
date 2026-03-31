import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv

# Load the secret URL from the .env file
load_dotenv()
SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL")

# The "Engine" is the actual connection to the database
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# The "SessionLocal" is a temporary workspace for a specific user's request
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# "Base" is the blueprint we use to build our database tables
Base = declarative_base()