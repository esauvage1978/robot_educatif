"""Split top-level CSS rules into (selector, body)."""


def split_rules(css):
    css = css.strip()
    i = 0
    n = len(css)
    while i < n:
        while i < n and css[i].isspace():
            i += 1
        if i >= n:
            break
        start = i
        depth = 0
        esc = False
        quote = None
        while i < n:
            c = css[i]
            if quote:
                if esc:
                    esc = False
                elif c == "\\":
                    esc = True
                elif c == quote:
                    quote = None
            elif c in '"\'':
                quote = c
            elif c == "{":
                depth += 1
            elif c == "}":
                depth -= 1
                if depth == 0:
                    i += 1
                    break
            i += 1
        chunk = css[start:i]
        if "{" not in chunk:
            continue
        sel, _, rest = chunk.partition("{")
        body = rest.rsplit("}", 1)[0]
        yield sel.strip(), body.strip()