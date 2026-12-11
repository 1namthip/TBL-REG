with open('sched_candidate_436.txt', 'r', encoding='utf-8') as f:
    cand_lines = f.readlines()

print("Candidate total lines:", len(cand_lines))
# Let's check lines 250 to 350 in candidate
for i in range(290, 330):
    print(f"{i+1}: {cand_lines[i].rstrip()}")
