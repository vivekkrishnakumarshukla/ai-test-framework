TESTCASE_PROMPT = """
Generate functional test cases in Gherkin format.

Rules:
- Include Positive, Negative, Edge cases
- Add Test ID (TC_XX)
- Avoid duplicates

Context:
{context}
"""

SCRIPT_PROMPT = """
Generate Playwright JS test scripts.

Rules:
- Reuse locators if exist
- Reuse page methods
- Follow naming TC_XX_Name.spec.js
- Use async/await

Testcases:
{testcases}

Existing Locators:
{locators}
"""