with open('script_7046.py', 'r', encoding='utf-8') as f:
    text = f.read()

# find manage_schedule_jsx
s = text.find("manage_schedule_jsx = '''")
e = text.find("'''\n\nwith open", s)
jsx = text[s+len("manage_schedule_jsx = '''"):e]
print("manage_schedule_jsx len:", len(jsx))
print("First 200:")
print(jsx[:200])
print("Last 200:")
print(jsx[-200:])
