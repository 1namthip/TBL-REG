with open('script_7046.py', 'r', encoding='utf-8') as f:
    text = f.read()

s = text.find("manage_schedule_jsx = '''")
print("s is:", s)
# find triple quotes after s
p = s + len("manage_schedule_jsx = '''")
end_quote = text.find("'''", p)
print("end_quote:", end_quote)
print("Text around end_quote:")
print(text[end_quote-200:end_quote+200])
