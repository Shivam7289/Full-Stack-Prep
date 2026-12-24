# Stride study tracker

Coach-built reference app with fictional seed data. The code illustrates browser forms, progress calculations, SQL persistence, comment threads, optimistic updates, a study coaching API and per-account access checks. This copy excludes the live site ID, any credentials and all actual journal records.

With Node 24, run the following in this directory.

```sh
npm run build
npm run validate
node scripts/test.mjs
npm run dev
```

Open http://127.0.0.1:4173 while the local demo runs. The preview uses a fixed test identity and a separate SQLite database. It does not connect to the live journal. Never deploy the local test server.

## Where to read

- src/client.js implements study logging, review summaries and comment threads.
- src/server.js validates actions, checks record versions and exposes coaching operations.
- drizzle/0000_journal.sql defines the primary key and storage columns.
- scripts/test.mjs verifies the core flows using a temporary in-memory database.
