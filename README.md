## Notes App (Express)

A minimal REST API for managing notes using Express. Data is stored in memory for simplicity.

### Requirements

- Node.js 16+

### Install

```bash
npm install
```

### Run

```bash
npm start
```

Server runs on `http://localhost:3000`.

### Base URL

- `/api/v1`

### Endpoints

- `GET /api/v1/notes` — list all notes
- `POST /api/v1/notes` — create a note
  - JSON body: `{ "title": "string", "content": "string" }`
- `GET /api/v1/notes/:id` — get a single note
- `PUT /api/v1/notes/:id` — update a note
  - JSON body: `{ "title": "string", "content": "string" }`
- `DELETE /api/v1/notes/:id` — delete a note

### Example requests

List notes:

```bash
curl http://localhost:3000/api/v1/notes
```

Create note:

```bash
curl -X POST http://localhost:3000/api/v1/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Hello"}'
```

Update note:

```bash
curl -X PUT http://localhost:3000/api/v1/notes/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated","content":"World"}'
```

Delete note:

```bash
curl -X DELETE http://localhost:3000/api/v1/notes/1
```

### Project structure

```
src/
  app.js                 # Express app setup and route mounting
  routes/noteRoutes.js   # Notes REST routes
  controllers/noteController.js  # Handlers and in-memory storage
```

### Notes

- Storage is in-memory (`savedNotes` array). Data resets on server restart.

### API Documentation

Please import the postman collection from `notes-app/postman_collection/postman_collection.json` to test the API.
# notes-app
# notes-app-bcmguru
