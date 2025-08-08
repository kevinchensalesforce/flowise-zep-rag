import os
import time
from dotenv import load_dotenv
from zep_cloud.client import Zep
from zep_cloud.types import Message

load_dotenv()

API_KEY = os.environ.get("ZEP_API_KEY")
client = Zep(api_key=API_KEY)

try:
    # Test connection by creating user with timestamp
    user_id = f"test_user_{int(time.time())}"
    user = client.user.add(user_id=user_id)
    print(f"[OK] Connected to Zep - User created: {user_id}")
    
    # Test thread creation
    thread_id = f"thread_{int(time.time())}"
    thread = client.thread.create(user_id=user_id, thread_id=thread_id)
    print(f"[OK] Thread created: {thread_id}")
    
    # Test message addition
    message = Message(role="user", content="Hello, this is a test message")
    client.thread.add_messages(thread_id=thread_id, messages=[message])
    print(f"[OK] Message added successfully")
    
    # Test message retrieval
    thread_data = client.thread.get(thread_id=thread_id)
    print(f"[OK] Thread retrieved successfully")
    
    print("\n=== ZEP CONNECTION TEST PASSED ===")
    
except Exception as e:
    print(f"[ERROR] {e}")
    print("\n=== ZEP CONNECTION TEST FAILED ===")