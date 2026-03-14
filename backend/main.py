
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agents.langgraph_agent import run_agent

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def read_root():
    return {"message": "AI First CRM HCP Module Backend"}


@app.post("/ai-agent")
def ai_agent(req: ChatRequest):
    return run_agent(req.message)
