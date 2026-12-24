CREATE TABLE journal (
 owner TEXT NOT NULL,
 id TEXT NOT NULL,
 kind TEXT NOT NULL,
 parent TEXT NOT NULL,
 body TEXT NOT NULL,
 version INTEGER NOT NULL,
 updated TEXT NOT NULL,
 PRIMARY KEY (owner, id)
);
