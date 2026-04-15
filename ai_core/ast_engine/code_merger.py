def merge_locator(file_content, locator_name, locator_value):
    if locator_value in file_content:
        return file_content

    new_line = f"\nexport const {locator_name} = '{locator_value}';"
    return file_content + new_line