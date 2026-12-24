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

## Practice workspace

Open the Practice tab for six original C# challenges. Each editor accepts a complete public static method. Use Mono-compatible C# syntax without nullable reference annotations. The editor keeps local drafts. Run checks three examples. Submit stores an attempt in the journal and tests the full set. The first accepted submission per problem earns 10 or 20 personal practice points.

The editor asks for consent before sending source and test scaffolding to the external Wandbox compiler. Use only non-sensitive practice code. The site's server never compiles submitted programs locally. Download generates a C# console program for use without the remote service.

The automated tests simulate compiler responses, including failed cases, and check that running examples does not write a submission. This is a personal practice tool. Official platform ratings are maintained by the platforms that host rated contests.
