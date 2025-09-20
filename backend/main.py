from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import workflow, documents, chat

app = FastAPI(title="GenAI Stack")

# Allow frontend requests
origins = [
    "http://localhost:3000",   # React
    "http://127.0.0.1:3000",
    "http://localhost:5173",   # Vite
    "http://127.0.0.1:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,   # use ["*"] to allow all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(workflow.router, prefix="/workflow", tags=["Workflow"])
app.include_router(documents.router, prefix="/documents", tags=["Documents"])
app.include_router(chat.router, prefix="/chat", tags=["Chat"])
