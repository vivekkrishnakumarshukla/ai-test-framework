from ai_core.llm.llm_client import call_llm
from ai_core.llm.prompts import SCRIPT_PROMPT

def generate_script(testcases, locators):
    prompt = SCRIPT_PROMPT.format(
        testcases=testcases,
        locators=locators
    )

    return call_llm(prompt)