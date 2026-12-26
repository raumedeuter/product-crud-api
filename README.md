# Product CRUD API

A REST API for managing products, built with Express.js. Products are kept in memory, so they reset when the server restarts.

## Setup

Requires Node.js 18 or later.

```bash
npm install
npm start
```

The server runs on http://localhost:3000. Set the `PORT` environment variable to change the port.

## Endpoints

| Method | Path | Description | Success |
| --- | --- | --- | --- |
| POST | `/products` | Create a product | 201 |
| GET | `/products` | Get all products | 200 |
| GET | `/products/:id` | Get a product by ID | 200 |
| PUT | `/products/:id` | Update a product | 200 |
| DELETE | `/products/:id` | Delete a product | 200 |

Invalid input returns `400`. An unknown ID returns `404`.

## Product fields

| Field | Type | Required on create |
| --- | --- | --- |
| `name` | string | yes |
| `price` | number, 0 or more | yes |
| `description` | string | no (default `""`) |
| `quantity` | whole number, 0 or more | no (default `0`) |

The server generates `id`. An update changes only the fields you send.

## Examples

```bash
# Create
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Laptop", "price": 1200, "quantity": 5}'

# Get all
curl http://localhost:3000/products

# Get one
curl http://localhost:3000/products/1

# Update
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price": 999}'

# Delete
curl -X DELETE http://localhost:3000/products/1
```

## Tests

```bash
npm test
```
