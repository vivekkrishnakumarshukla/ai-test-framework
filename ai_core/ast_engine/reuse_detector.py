def detect_existing_locator(locator, existing_code):
    return locator in existing_code

def detect_existing_function(func_name, code):
    return func_name in code