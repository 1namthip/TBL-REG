with open('frontend/dist/assets/index-oxVeD4a2.js', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('function zr(')
print("idx of function zr:", idx)
if idx != -1:
    print(text[idx:idx+1000])
