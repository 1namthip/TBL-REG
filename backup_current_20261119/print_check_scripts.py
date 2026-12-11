import os

for f in ['check_step_6204.py', 'find_all_writes.py', 'check_5849.py', 'check_step_436.py']:
    if os.path.exists(f):
        print(f"=== {f} ===")
        with open(f, 'r', encoding='utf-8') as fp:
            print(fp.read())
