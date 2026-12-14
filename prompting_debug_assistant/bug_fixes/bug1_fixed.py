def discounted_total(total):
    """Apply a ten percent discount to eligible orders."""
    if total >= 100:
        return total * 0.9
    return total


def main():
    for total in (50, 100, 200):
        print(discounted_total(total))


if __name__ == "__main__":
    main()
