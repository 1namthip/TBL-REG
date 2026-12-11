with open('AdminSchedule_437.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

print("AdminSchedule_437.jsx len:", len(text))
print("export mentions:")
for l in text.split('\n'):
    if 'export' in l:
        print(l)
print("Return JSX:")
idx = text.find('return (')
if idx != -1:
    print(text[idx:idx+300])
