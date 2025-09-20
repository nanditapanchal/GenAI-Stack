from fastapi import APIRouter, UploadFile, File, HTTPException
import fitz  # PyMuPDF
from services.embeddings import generate_embeddings
from services.vectorstore import store_embeddings
router = APIRouter()

@router.post("/upload", summary="Upload PDF and store embeddings")
async def upload_document(file: UploadFile = File(...)):
    content = await file.read()
    try:
        doc = fitz.open(stream=content, filetype="pdf")
        text = []
        for p in doc:
            text.append(p.get_text())
        text = "\n".join(text)
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid PDF or unable to parse")
    emb = generate_embeddings(text)
    store_embeddings(file.filename, emb)
    return {"msg": "processed", "name": file.filename}
