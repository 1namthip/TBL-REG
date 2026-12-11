for name in ['recovered_part1.py', 'scratch_step2_content.py', 'scratch_step3_content.py', 'scratch_step4_content.py']:
    with open(name, 'r', encoding='utf-8') as f:
        t = f.read()
    print(f"{name}: len={len(t)}, first line={t[:60].strip()}")
