person = {
    "name": "Anthony",
    "age":30,
    "skin_color": "black",
    "course": "Agentic engineering",
    "score": 87
    
}

person["email"] = "anthony@example.com"
person["age"] = 56 
person.pop("skin_color")

for key in person:
    print(key)
    
for key in person.values("Anthony"):
    print(values)