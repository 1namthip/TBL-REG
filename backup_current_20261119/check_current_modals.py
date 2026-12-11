with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

for l in text.split('\n'):
    if '{is' in l and '&&' in l:
        print(l.strip())
