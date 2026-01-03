from google import genai
from app.models.resume_input import ResumeInput
from app.prompts.resume_prompt import RESUME_GENERATION_PROMPT

import os
from dotenv import load_dotenv
import os
load_dotenv()

# The client gets the API key from the environment variable `GEMINI_API_KEY`.
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def generate_resume(resume_input: ResumeInput):
    prompt = RESUME_GENERATION_PROMPT.format(**resume_input.model_dump())
    response = client.models.generate_content(
        model="gemini-2.5-flash", contents=prompt
    )
    return response.text
    


from google import genai

# The client gets the API key from the environment variable `GEMINI_API_KEY`.
client = genai.Client()

response = client.models.generate_content(
    model="gemini-2.5-flash", contents="Explain how AI works in a few words"
)
print(response.text)







