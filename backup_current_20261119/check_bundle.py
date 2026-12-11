with open('frontend/dist/assets/index-oxVeD4a2.js', 'r', encoding='utf-8') as f:
    text = f.read()

print("Bundle size:", len(text))
idx = text.find('tbl_auth_user')
print("idx of tbl_auth_user:", idx)
# Let's see what is around tbl_auth_user
print(text[idx-200:idx+500])
