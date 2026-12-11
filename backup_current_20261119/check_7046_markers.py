with open('script_7046.py', 'r', encoding='utf-8') as f:
    text = f.read()

s = text.find("idx_s =")
print(text[s:s+500])
