                    React Frontend
                          │
                          │ REST API
                          ▼
                  Express.js Backend
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
        ▼                 ▼                 ▼
 PostgreSQL          Redis(BullMQ)      JWT Auth
        │                 │
        │                 ▼
        │          Background Workers
        │                 │
        └─────────────────┘
                  Execution Logs