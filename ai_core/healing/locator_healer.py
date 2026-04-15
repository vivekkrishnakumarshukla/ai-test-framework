def heal_locator(locator, dom_elements):
    for el in dom_elements:
        if locator in el:
            return locator

    # fallback
    if dom_elements:
        return dom_elements[0]

    return locator