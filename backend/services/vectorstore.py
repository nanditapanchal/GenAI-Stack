# Minimal chroma client usage - assumes chromadb installed and configured
try:
    import chromadb
    client = chromadb.PersistentClient(path='chromadb')
    collection = client.get_or_create_collection('documents')
except Exception as e:
    client = None
    collection = None

def store_embeddings(doc_id, emb):
    if collection is None:
        return
    collection.add(ids=[doc_id], embeddings=[emb], metadatas=[{'name': doc_id}], documents=[doc_id])

def query_similar(query_or_vector, n=3):
    # For local/demo, return stub context
    if collection is None:
        return "(demo) No vector DB available — returning no context."
    # If a text query is passed, embeddings needed first — simplified here
    results = collection.query(query_texts=[query_or_vector], n_results=n)
    return results
