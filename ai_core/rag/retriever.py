from langchain.embeddings import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS

def get_retriever():
    embeddings = OpenAIEmbeddings()
    db = FAISS.load_local("vector_store", embeddings)
    return db.as_retriever()

def retrieve(query):
    retriever = get_retriever()
    docs = retriever.get_relevant_documents(query)
    return docs