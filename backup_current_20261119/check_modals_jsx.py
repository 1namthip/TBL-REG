with open('script_7062.py', 'r', encoding='utf-8') as f:
    text = f.read()

s = text.find("new_modals_jsx = '''")
e = text.find("'''\n\ntext = text[:idx_m1]", s)
modals = text[s+len("new_modals_jsx = '''"):e]
print("new_modals_jsx len:", len(modals))
print("First 200:")
print(modals[:200])
print("Last 200:")
print(modals[-200:])
