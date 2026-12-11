with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

idx_start = text.find(") : activeMenu === 'manage-schedule' ? (")
# Next menu branch after manage-schedule
next_menu_idx = text.find(") : (", idx_start + 10)
# Look for AdminModules or next menu
idx_modules = text.find("<AdminModules", idx_start)
print(f"AdminModules is at: {idx_modules}")
# Find the line preceding AdminModules
idx_true_end = text.rfind(") : (", idx_start, idx_modules)
print(f"True end marker is at: {idx_true_end}")
print(text[idx_true_end-50:idx_true_end+100])
