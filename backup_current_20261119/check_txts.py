import glob
import os

for path in glob.glob('*.txt'):
    size = os.path.getsize(path)
    with open(path, 'r', encoding='utf-8', errors='ignore') as f:
        first = f.readline().strip()
    print(f"{path}: size={size}, first line={first[:60]}")
