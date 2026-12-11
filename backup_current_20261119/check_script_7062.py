with open('script_7062.py', 'r', encoding='utf-8') as f:
    text = f.read()

print("script_7062.py len:", len(text))
print("First 300 chars:")
print(text[:300])
print("...")
print("Last 300 chars:")
print(text[-300:])
