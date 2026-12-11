with open('apply_calendar_jsx.py', 'r', encoding='utf-8') as f:
    text = f.read()

print("apply_calendar_jsx.py len:", len(text))
print("First 200 chars:")
print(text[:200])
print("Last 200 chars:")
print(text[-200:])
