export async function extractLocators(page) {
  const elements = await page.$$("*");
  const locators = [];

  for (const el of elements) {
    const id = await el.getAttribute("id");
    const name = await el.getAttribute("name");
    const text = await el.textContent();

    if (id) locators.push(`#${id}`);
    else if (name) locators.push(`[name="${name}"]`);
    else if (text && text.trim().length < 30) locators.push(`text=${text.trim()}`);
  }

  return [...new Set(locators)];
}