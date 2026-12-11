with open('execute_complete_revert.py', 'r', encoding='utf-8') as f:
    text = f.read()

print("execute_complete_revert.py len:", len(text))
print("First 300 chars:")
print(text[:300])
print("...")
print("Last 300 chars:")
print(text[-300:])
