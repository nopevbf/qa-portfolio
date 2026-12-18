# API Testing — Postman & Newman Suite

Automated REST API test collection targeting the public **JSONPlaceholder** demo API (`https://jsonplaceholder.typicode.com`) with 100% synthetic payloads.

## Test Coverage

| Request | Method | Assertions |
|---|---|---|
| `GET /posts` | `GET` | HTTP 200, SLA `< 1500ms`, non-empty array, JSON contract keys (`userId`, `id`, `title`, `body`) |
| `POST /posts` | `POST` | HTTP 201 Created, echoes synthetic payload fields, returns numeric `id` |
| `PUT /posts/1` | `PUT` | HTTP 200 OK, reflects updated synthetic title and resource ID |
| `DELETE /posts/1` | `DELETE` | HTTP 200 OK |
| `GET /posts/999999` | `GET` | Negative test: HTTP 404 Not Found, empty JSON object `{}` |

## Run via Newman CLI

```bash
npx newman run api-testing/postman/jsonplaceholder-demo-api.postman_collection.json \
  -e api-testing/postman/demo-api.postman_environment.json \
  --reporters cli
```
