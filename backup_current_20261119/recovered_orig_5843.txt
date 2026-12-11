# -*- coding: utf-8 -*-
import sys

with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Load references
with open('scratch_step4_content.py', 'r', encoding='utf-8') as f:
    s4_code = f.read()
with open('scratch_step3_content.py', 'r', encoding='utf-8') as f:
    s3_code = f.read()
with open('scratch_step2_content.py', 'r', encoding='utf-8') as f:
    s2_code = f.read()
with open('scratch_orig_manage_schedule.txt', 'r', encoding='utf-8') as f:
    orig_manage_schedule_jsx = f.read()

# Helper to extract variable from python source file
def get_var_from_code(code, varname):
    target = varname + ' = """'
    idx = code.find(target)
    if idx == -1:
        target = varname + " = '''"
        idx = code.find(target)
    if idx == -1:
        return None
    start = idx + len(target)
    delim = code[idx + len(varname) + 3 : start]
    end = code.find(delim, start)
    return code[start:end]

# 1. Step 4 Reverts
details_old = get_var_from_code(s4_code, 'details_old')
details_new = get_var_from_code(s4_code, 'details_new')
modal1_footer_old = get_var_from_code(s4_code, 'modal1_footer_old')
modal1_footer_new = get_var_from_code(s4_code, 'modal1_footer_new')
add_row2_old = get_var_from_code(s4_code, 'add_row2_old')
add_row2_new = get_var_from_code(s4_code, 'add_row2_new')
edit_row2_old = get_var_from_code(s4_code, 'edit_row2_old')
edit_row2_new = get_var_from_code(s4_code, 'edit_row2_new')

if details_new in content:
    content = content.replace(details_new, details_old)
    print("Reverted Modal 1 details!")
else:
    print("details_new not found")

if modal1_footer_new in content:
    content = content.replace(modal1_footer_new, modal1_footer_old)
    print("Reverted Modal 1 footer!")
else:
    print("modal1_footer_new not found")

if add_row2_new in content:
    content = content.replace(add_row2_new, add_row2_old)
    print("Reverted Modal 2 Add row 2!")
else:
    print("add_row2_new not found")

if edit_row2_new in content:
    content = content.replace(edit_row2_new, edit_row2_old)
    print("Reverted Modal 3 Edit row 2!")
else:
    print("edit_row2_new not found")

# Replace manage-schedule
start_marker = ") : activeMenu === 'manage-schedule' ? (\n"
end_marker = "\n            ) : (\n              <AdminModules activeMenu={activeMenu}"
s_pos = content.find(start_marker)
e_pos = content.find(end_marker, s_pos)
if s_pos != -1 and e_pos != -1:
    content = content[:s_pos + len(start_marker)] + orig_manage_schedule_jsx + content[e_pos:]
    print("Reverted manage-schedule section to weekly schedule table!")
else:
    print("Could not find manage-schedule markers:", s_pos, e_pos)

# 2. Step 3 Reverts
new_save_edit = get_var_from_code(s3_code, 'new_save_edit')
old_save_edit = get_var_from_code(s3_code, 'old_save_edit')
new_del = get_var_from_code(s3_code, 'new_del')
old_del = get_var_from_code(s3_code, 'old_del')

if new_save_edit and new_save_edit in content:
    content = content.replace(new_save_edit, old_save_edit)
    print("Reverted handleSaveEditSchedule!")
else:
    print("new_save_edit not found")

if new_del and new_del in content:
    content = content.replace(new_del, old_del)
    print("Reverted handleDeleteSchedule!")
else:
    print("new_del not found")

# 3. Step 2 Reverts
new_states = get_var_from_code(s2_code, 'new_states')
old_states = get_var_from_code(s2_code, 'old_states')
new_handlers = get_var_from_code(s2_code, 'new_handlers')
old_handlers = get_var_from_code(s2_code, 'old_handlers')
new_edit_open = get_var_from_code(s2_code, 'new_edit_open')
old_edit_open = get_var_from_code(s2_code, 'old_edit_open')

if new_states and new_states in content:
    content = content.replace(new_states, old_states)
    print("Reverted states!")
else:
    print("new_states not found")

if new_handlers and new_handlers in content:
    content = content.replace(new_handlers, old_handlers)
    print("Reverted handlers (open add & detail)!")
else:
    print("new_handlers not found")

if new_edit_open and new_edit_open in content:
    content = content.replace(new_edit_open, old_edit_open)
    print("Reverted handleOpenEditModal!")
else:
    print("new_edit_open not found")

# 4. Step 1 Reverts: Remove ThaiDatePicker and helpers
cal_start_marker = "// Thai Localization & Calendar Helpers\n"
cal_end_marker = "// Comprehensive Initial Schedule with Morning"
p1 = content.find(cal_start_marker)
p2 = content.find(cal_end_marker)
if p1 != -1 and p2 != -1:
    content = content[:p1] + content[p2:]
    print("Removed ThaiDatePicker and Thai Calendar helpers!")
else:
    print("ThaiDatePicker helpers marker not found")

with open('frontend/src/components/AdminSchedule.jsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Full revert completed!")
