"""A simple command-line calculator supporting basic arithmetic operations."""


def add(a: float, b: float) -> float:
    return a + b


def subtract(a: float, b: float) -> float:
    return a - b


def multiply(a: float, b: float) -> float:
    return a * b


def divide(a: float, b: float) -> float:
    if b == 0:
        raise ZeroDivisionError("Cannot divide by zero.")
    return a / b


OPERATIONS = {
    "+": add,
    "-": subtract,
    "*": multiply,
    "/": divide,
}


def calculate(a: float, operator: str, b: float) -> float:
    """Perform a calculation given two numbers and an operator."""
    if operator not in OPERATIONS:
        raise ValueError(f"Unknown operator '{operator}'. Use one of: {', '.join(OPERATIONS)}")
    return OPERATIONS[operator](a, b)


def main() -> None:
    print("Python Calculator")
    print("Supported operators: +  -  *  /")
    print("Type 'quit' to exit.\n")

    while True:
        expression = input(">>> ").strip()
        if expression.lower() in ("quit", "exit", "q"):
            print("Goodbye!")
            break
        if not expression:
            continue

        parts = expression.split()
        if len(parts) != 3:
            print("Usage: <number> <operator> <number>  (e.g. 5 + 3)")
            continue

        try:
            a = float(parts[0])
            operator = parts[1]
            b = float(parts[2])
            result = calculate(a, operator, b)
            print(f"= {result}")
        except ZeroDivisionError as e:
            print(f"Error: {e}")
        except ValueError as e:
            print(f"Error: {e}")


if __name__ == "__main__":
    main()
