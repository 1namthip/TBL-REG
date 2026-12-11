with open('frontend/dist/assets/index-oxVeD4a2.js', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('EVT-18')
start = text.rfind('[', 0, idx)
print("Before array:")
print(text[start-200:start])
