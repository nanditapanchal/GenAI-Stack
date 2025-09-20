import os
from dotenv import load_dotenv
load_dotenv()
import openai
openai.api_key = os.getenv('OPENAI_API_KEY', None)

def generate_embeddings(text: str):
    # Split into chunks if needed - simplified here
    if not openai.api_key:
        # return dummy vector for local testing
        return [0.0]*1536
    resp = openai.Embedding.create(model='text-embedding-3-small', input=text)
    return resp['data'][0]['embedding']
