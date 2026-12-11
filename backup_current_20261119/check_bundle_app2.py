with open('frontend/dist/assets/index-oxVeD4a2.js', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('tbl_auth_user')
print(text[idx+1400:idx+2500])
