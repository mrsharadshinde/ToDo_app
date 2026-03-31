import json

# Helper function to load data
class Helper():
    def __init__(self):
        self.filepath = "Data/task_db.json"

    def load_data(self) -> dict:
        try:
            with open(self.filepath, 'r') as f:
                data = json.load(f)
                return data
        except FileNotFoundError:
            return {'message': 'Task DB not found'}

    # helper function to save data
    def save_data(self, data: dict):
        data_to_save = {str(key): value.model_dump() for key, value in data.items()}
        try:
            with open(self.filepath, 'w') as f:
                json.dump(data_to_save, f, indent=4)
        except FileNotFoundError:
            return {'message': 'Task DB not found'}
