from pydantic import BaseModel

class TodoCreate(BaseModel):
    name : str
    description : str

class Todo(TodoCreate):
    id : int



Todo_db = {

}