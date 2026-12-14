def split_bill(total, people):
    """Return the per-person cost, or zero for an empty group."""
    if people == 0:
        return 0
    return total / people


def main():
    cases = [(90, 3), (0, 2), (100, 0)]
    for total, people in cases:
        print(split_bill(total, people))


if __name__ == "__main__":
    main()
