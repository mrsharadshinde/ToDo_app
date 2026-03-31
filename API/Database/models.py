from sqlalchemy import Column, Integer, String
from Database.database import Base

class TodoItem(Base):
    __tablename__ = "todos" # The actual name of the table in PostgreSQL

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    description = Column(String)