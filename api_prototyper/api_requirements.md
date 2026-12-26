# API Requirements – Shelf Inventory API

## Domain
A small online store tracks products, categories and available units in one warehouse. Staff use the low-stock list to plan purchases. All paths below are relative to /v1.

## Target Users
- Inventory managers maintain the catalog and record physical counts.
- Analysts have read-only access for replenishment reports.

## Core Operations
- `GET /products` — List products in ascending ID order.
- `POST /products` — Create a product with a server-generated ID.
- `GET /products/{id}` — Get a product by ID.
- `PUT /products/{id}` — Replace a product without changing its ID.
- `DELETE /products/{id}` — Delete a product only when stock is zero.
- `GET /categories` — List categories in ascending ID order.
- `POST /categories` — Create a category with a server-generated ID.
- `GET /categories/{id}` — Get a category by ID.
- `PUT /categories/{id}` — Replace a category without changing its ID.
- `DELETE /categories/{id}` — Delete a category only when no products use it.
- `GET /products/low-stock` — List products with fewer than five units, including zero.

## Data Validation Rules
- Require all input fields on POST and PUT. Reject unknown fields and client-supplied IDs. Use UUIDs for resource IDs.
- Names must contain 1–80 characters including at least one non-whitespace character. Category names must be unique.
- Each product needs an existing categoryId and a unique SKU (sku) of 3–24 uppercase ASCII letters, digits or hyphens.
- Store the USD price as a positive integer (priceCents). Quantity (quantity) must be an integer of zero or more.
- Reject duplicate keys and prohibited deletions with 409. A missing resource or referenced category returns 404.

## Non-Functional Requirements
- Latency target at 20 requests per second is p95 below 200 ms for reads and 400 ms for writes.
- Require HTTPS and JWT authentication on every request. Verify signature, issuer, audience and expiration. Return 401 for invalid credentials and 403 for unauthorized roles.
- Rate limit each user to 100 requests per minute. Return 429 with Retry-After in seconds when exceeded.
- Return JSON errors with code and message. Use 400 for malformed input and 500 for unexpected failures. Never expose stack traces.

## Pagination and acceptance checks
All lists use page (default 1, minimum 1) and limit (default 10, range 1–100). Sort by ascending ID and return items, page, limit and total matching records. Pages beyond the last return an empty array.

For a manager, creating a product with four units returns 201 and includes it in the low-stock list. Replacing it with five units returns 200 and removes it from that list. Deleting it returns 409 until quantity reaches zero, then 204. An analyst attempting the same write receives 403.
