with open('frontend/dist/assets/index-oxVeD4a2.js', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('EVT-18')
start = text.rfind('[', 0, idx)
end = text.find('];', idx) + 2
print("After kr array:")
print(text[end:end+2000])
