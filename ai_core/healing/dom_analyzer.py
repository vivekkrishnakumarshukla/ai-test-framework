from bs4 import BeautifulSoup

def extract_dom(html):
    soup = BeautifulSoup(html, "html.parser")
    elements = []

    for tag in soup.find_all(True):
        if tag.get("id"):
            elements.append(f"#{tag.get('id')}")
        elif tag.get("name"):
            elements.append(f"[name='{tag.get('name')}']")
    
    return elements