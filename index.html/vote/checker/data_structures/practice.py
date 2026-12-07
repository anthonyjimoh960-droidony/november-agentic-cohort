# --- 1. DICTIONARY EXAMPLE ---
print("--- DICTIONARY ---")
student = {
    "name": "Chidi",
    "age": 21,
    "course": "Python"
}

# Look up a value
print("Student Name:", student["name"])

# Add a new key-value pair and print the whole dictionary
student["grade"] = "A"
print("Updated Dictionary:", student)


# --- 2. SET EXAMPLE ---
print("\n--- SET ---")
# Notice the duplicate numbers (2 and 4)
numbers = {1, 2, 2, 3, 4, 4, 4}

# Print to see duplicates automatically vanish
print("Unique Numbers:", numbers)

# Add a new number and print again
numbers.add(5)
print("After adding 5:", numbers)
