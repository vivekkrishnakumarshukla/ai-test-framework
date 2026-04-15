from ai_core.graph.workflow import build_graph

graph = build_graph()

query = "User login functionality"

result = graph.invoke({"query": query})

print(result["testcases"])