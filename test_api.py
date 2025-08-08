import os
from dotenv import load_dotenv
from zep_cloud.client import Zep

load_dotenv()
client = Zep(api_key=os.environ.get("ZEP_API_KEY"))

print("Available methods:")
print([attr for attr in dir(client) if not attr.startswith('_')])