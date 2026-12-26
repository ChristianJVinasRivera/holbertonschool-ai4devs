# Benchmark tasks | Shelf inventory

A store receives deliveries, checks which products need replenishment and reserves units for orders. Each exercise covers one of these operations and runs independently with Python 3.12, its standard library and pytest. No external services or real customer records are needed.

| Task | Skill | Estimated time, including tests |
| --- | --- | --- |
| 1. Receive a delivery | Parse and validate CSV | 20 minutes |
| 2. Find low stock | Query SQLite and aggregate data | 25 minutes |
| 3. Reserve an order | Debug state changes and write regression tests | 20 minutes |

Use the [same environment](setup_notes.md) for both series. Implement one module per task and put its tests in a matching `test_<module>.py` file. Write a pytest check for each numbered criterion. Parameterized tests are allowed.

## Task 1 - Receive a delivery

**Requirements**

Implement `parse_delivery(text)` in `delivery.py`. Read CSV with the exact header `sku,units`. Ignore empty lines. Trim both fields, uppercase the SKU and sum repeated SKUs. A normalized SKU must match `[A-Z0-9-]{3,24}` in full. Units must contain only ASCII digits and represent a positive integer. Reject the entire delivery on the first invalid row.

**Inputs**

A CSV string. For example,

```csv
sku,units
 mug-01 ,2
BAG-02,1
MUG-01,3
```

**Outputs**

A dictionary mapping each normalized SKU to its total units, such as `{"MUG-01": 5, "BAG-02": 1}`. Invalid input raises `ValueError`.

**Acceptance criteria**

1. The sample returns exactly the dictionary above, with a single entry for the mug.
2. A header followed only by blank lines returns `{}`.
3. An empty string, the header `units,sku` or a row with three fields raises `ValueError`.
4. Rows containing `A!,3`, `MUG-01,0`, `MUG-01,-1` or `MUG-01,1.5` each raise `ValueError`, even after a valid row.

## Task 2 - Find low stock across locations

**Requirements**

Implement `low_stock(conn, threshold=5)` in `stock.py`. Use one parameterized SQL query on an open SQLite connection. Sum units across all locations for each product. Include products with no stock rows as zero. Return totals strictly below the threshold, ordered by total ascending and then SKU ascending. Leave the database unchanged.

**Inputs**

An in-memory SQLite connection and a nonnegative integer threshold. Load this fixture into a fresh connection for each test with `conn.executescript(...)`.

```sql
CREATE TABLE products (sku TEXT PRIMARY KEY);
CREATE TABLE stock (sku TEXT, location TEXT, units INTEGER NOT NULL);
INSERT INTO products VALUES ('MUG-01'), ('BAG-02'), ('PEN-03'), ('BOX-04');
INSERT INTO stock VALUES
  ('MUG-01', 'A', 2), ('MUG-01', 'B', 3),
  ('BAG-02', 'A', 2), ('BOX-04', 'B', 2);
```

**Outputs**

A list of `(sku, total_units)` tuples. At the default threshold the result is `[("PEN-03", 0), ("BAG-02", 2), ("BOX-04", 2)]`.

**Acceptance criteria**

1. The default result matches the example exactly, including the missing stock row and the alphabetical tie break.
2. A threshold of 6 adds `("MUG-01", 5)` at the end. At 5 that product is excluded.
3. Threshold 0 returns `[]`. An empty products table also returns `[]`.
4. Repeating the call yields the same list and leaves all rows in both tables unchanged.

## Task 3 - Fix partial order reservations

**Requirements**

Repair `reserve(stock, order)` in `reservation.py`. A failed order currently deducts earlier items. Reproduce the defect with a failing test before editing the function. Keep the signature and update the original stock dictionary only if every line can be filled. Never modify the order.

Use the same starting code in both series.

```python
def reserve(stock, order):
    for sku, units in order.items():
        if sku not in stock or units > stock[sku]:
            return False
        stock[sku] -= units
    return True
```

**Inputs**

Two dictionaries keyed by SKU. Stock counts are nonnegative integers. Each requested quantity must be a positive integer, excluding booleans. For example, use `stock = {"MUG-01": 5, "BAG-02": 1}` and `order = {"MUG-01": 2, "BAG-02": 3}`.

**Outputs**

Return `True` after a successful reservation or `False` on failure. For the sample, return `False` and leave all five mugs and the one bag in stock.

**Acceptance criteria**

1. The sample regression test fails on the starter and passes after the fix. Compare both dictionaries against saved copies.
2. With fresh sample stock, ordering two mugs and one bag returns `True` and leaves `{"MUG-01": 3, "BAG-02": 0}`. The order is unchanged.
3. An unknown SKU or a quantity of `0`, `-1`, `1.5` or `True` returns `False` and leaves both dictionaries unchanged.
4. An empty order returns `True` without changing stock.

## Scoring and comparison

Run the corresponding command from the attempt directory.

```sh
python -m pytest -q --cov=delivery --cov-report=term-missing test_delivery.py
python -m pytest -q --cov=stock --cov-report=term-missing test_stock.py
python -m pytest -q --cov=reservation --cov-report=term-missing test_reservation.py
```

A task is complete when all four criteria pass and the implementation meets the stated constraints. Review the SQL parameter binding and the original failing regression test separately. Stop at 30 minutes and record any remaining failures.

Record one row per attempt. Count nonblank lines of implementation code separately from tests. Rate focus from 1 (frequent interruptions) to 5 (uninterrupted work).

| Task | Series | Seconds | Criteria passed / 4 | Coverage | Lines of code | Focus / 5 | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | A, manual | | | | | | |
| 1 | B, assisted | | | | | | |
| 2 | A, manual | | | | | | |
| 2 | B, assisted | | | | | | |
| 3 | A, manual | | | | | | |
| 3 | B, assisted | | | | | | |

For each completed pair, compute time saved as `100 × (manual seconds − assisted seconds) / manual seconds`. A negative result means the assisted attempt took longer. Report incomplete runs separately. Compare coverage and focus alongside elapsed time.
