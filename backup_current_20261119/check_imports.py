with open('sched_candidate_436.txt', 'r', encoding='utf-8') as f:
    for l in f:
        if 'import ' in l and 'from ' in l:
            print(l.strip())
