import os
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from chunking import chunk_text

def ingest_documents(file_path):
    with open(file_path, "r") as f:
        text = f.read()

    chunks = chunk_text(text)

    embeddings = OpenAIEmbeddings()
    vector_store = FAISS.from_texts(chunks, embeddings)

    vector_store.save_local("vector_store")

    print("✅ Documents ingested successfully")

if __name__ == "__main__":
    ingest_documents("sample_srs.txt")