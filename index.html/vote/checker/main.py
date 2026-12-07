
def check_voting_eligibility():
    print("=== Voter Eligibility Check ===\n")
    name = input("Enter your full name: ").strip()

    while True:
        try:
            age = int(input("Enter your age: "))
            if age < 0 or age > 120:
                print("Please enter a valid age (0-120).")
                continue
            break
        except ValueError:
            print("Invalid input. Please enter a number.")

    citizenship = input("Are you a citizen? (yes/no): ").strip().lower()
    registered = input("Are you registered to vote? (yes/no): ").strip().lower()

    is_citizen = citizenship in ("yes", "y")
    is_registered = registered in ("yes", "y")

    if age >= 18 and is_citizen and is_registered:
        print(f"\n✅ {name}, you ARE eligible to vote!")
        return True
    else:
        print(f"\n❌ {name}, you are NOT eligible to vote. Reasons:")
        if age < 18:
            print(f"   - You are under 18 (you are {age}).")
        if not is_citizen:
            print("   - You are not a citizen.")
        if not is_registered:
            print("   - You are not registered to vote.")
        return False



