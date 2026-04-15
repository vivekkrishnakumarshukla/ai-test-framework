from langgraph.graph import StateGraph
from ai_core.rag.retriever import retrieve
from ai_core.llm.llm_client import call_llm
from ai_core.llm.prompts import TESTCASE_PROMPT

def generate_testcases(state):
    docs = retrieve(state["query"])
    context = "\n".join([d.page_content for d in docs])
    result = call_llm(TESTCASE_PROMPT.format(context=context))
    return {"testcases": result}

def build_graph():
    graph = StateGraph()

    graph.add_node("generate_testcases", generate_testcases)
    graph.set_entry_point("generate_testcases")

    return graph