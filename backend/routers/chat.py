from fastapi import APIRouter
from pydantic import BaseModel
from services.llm import ask_llm
from services.vectorstore import query_similar
router = APIRouter()

class ChatRequest(BaseModel):
    query: str
    workflow_id: int = 1
    use_kb: bool = False

@router.post("/", summary="Run chat through workflow")
async def chat(req: ChatRequest):
    context = None
    if req.use_kb:
        # Get top context from vectorstore (optional)
        context = query_similar(req.query, n=3)
    resp = ask_llm(req.query, context=context)
    return {"response": resp}
