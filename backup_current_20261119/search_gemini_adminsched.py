import os

root = r"C:\Users\narmthip yuangram\.gemini\antigravity"
matches = []
for dirpath, dirnames, filenames in os.walk(root):
    for f in filenames:
        if 'AdminSchedule' in f:
            full = os.path.join(dirpath, f)
            try:
                size = os.path.getsize(full)
                matches.append((full, size))
            except Exception:
                pass

print(f"Total matches: {len(matches)}")
for m in matches:
    print(m)
