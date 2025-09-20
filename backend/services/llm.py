import os
from dotenv import load_dotenv
load_dotenv()
import openai
openai.api_key = os.getenv('OPENAI_API_KEY', None)

def ask_llm(query: str, context=None):
    prompt = f"Context:\n{context}\n\nQuestion: {query}" if context else query
    if not openai.api_key:
        return "(demo) This is a stub response because OPENAI_API_KEY is not set."
    resp = openai.ChatCompletion.create(
        model='gpt-4o-mini',
        messages=[{'role':'user','content':prompt}]
    )
    return resp['choices'][0]['message']['content']
