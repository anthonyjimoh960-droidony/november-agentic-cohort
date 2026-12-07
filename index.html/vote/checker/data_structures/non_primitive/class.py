
registered_students = {"Alice", "Bob", "Charlie", "Diana"}
print("Initial registered students:", registered_students)

registered_students.add("Eve")
registered_students.add("Frank")
print("After adding two students:", registered_students)

registered_students.remove("Bob")   
print("After removing a student:", registered_students)

student_details = {
    "name": "Alice",
    "age": 20,
    "course": "Computer Science",
    "score": 85
}
print("Student details:", student_details)

print("\n--- Student Details ---")
print("Name:  ", student_details["name"])
print("Age:   ", student_details["age"])
print("Course:", student_details["course"])
print("Score: ", student_details["score"])

student_details["score"] = 92
print("\nUpdated score:", student_details["score"])

print("\n--- All Key-Value Pairs ---")
for key, value in student_details.items():
    print(f"{key}: {value}")