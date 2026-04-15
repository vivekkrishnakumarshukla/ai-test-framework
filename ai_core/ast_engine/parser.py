from tree_sitter import Language, Parser

Language.build_library(
    'build/my-languages.so',
    ['tree-sitter-javascript']
)

JS_LANGUAGE = Language('build/my-languages.so', 'javascript')

parser = Parser()
parser.set_language(JS_LANGUAGE)

def parse_js(code):
    return parser.parse(bytes(code, "utf8"))