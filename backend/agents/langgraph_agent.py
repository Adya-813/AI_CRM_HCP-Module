
import os
from groq import Groq
from dotenv import load_dotenv
from .tools import log_interaction_tool, edit_interaction_tool, materials_tool, followup_tool, memory_tool

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def run_agent(message):

 response = client.chat.completions.create(
  model="llama-3.1-8b-instant",
  messages=[
   {"role":"system","content":"Extract structured HCP interaction info"},
   {"role":"user","content":message}
  ]
 )

 text = response.choices[0].message.content

 interaction = log_interaction_tool(text)
 materials = materials_tool(text)

 interaction["materials_shared"] = materials

 return interaction
