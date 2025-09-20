from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict
from models.db import get_db_connection
import json

router = APIRouter()

class Workflow(BaseModel):
    name: str
    description: str = ""
    definition: Dict = {}

# In-memory quick store (also saved to DB endpoint optional)
WORKFLOWS = []

@router.post("/", summary="Create a workflow (stack)")
def create_workflow(wf: Workflow):
    obj = wf.dict()
    obj['id'] = len(WORKFLOWS) + 1
    WORKFLOWS.append(obj)
    return {"msg": "created", "workflow": obj}

@router.get("/", summary="List workflows")
def list_workflows():
    return {"workflows": WORKFLOWS}

@router.get("/{workflow_id}", summary="Get workflow by id")
def get_workflow(workflow_id: int):
    for w in WORKFLOWS:
        if w['id'] == workflow_id:
            return w
    raise HTTPException(status_code=404, detail="Workflow not found")
