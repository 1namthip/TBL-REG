with open('frontend/dist/assets/index-oxVeD4a2.js', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.rfind('function zr(', 0, 816594)
print("rfind function zr:", idx)
if idx != -1:
    print(text[idx:idx+500])
else:
    # check var zr or const zr or let zr
    for decl in ['var zr', 'let zr', 'const zr', 'zr=']:
        p = text.rfind(decl, 0, 816594)
        print(decl, p)
