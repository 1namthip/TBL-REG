with open('frontend/dist/assets/index-oxVeD4a2.js', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('EVT-18')
print("idx of EVT-18 in bundle:", idx)
# find start of that array
start = text.rfind('[', 0, idx)
end = text.find('];', idx)
print("Array len:", end - start)
print(text[start:start+500])
