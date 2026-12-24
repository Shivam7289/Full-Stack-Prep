# Study plan

Use the journal for live progress. These are planned activities.

## Week 1 · Code from a blank file

- Session 1 · Complete the Day 1 duplicate-ID exercise. Note where you first needed help.
- Session 2 · Write a loop that counts valid IDs. Trace an empty list and repeated values by hand.
- Session 3 · Practise arrays and strings. Reverse a string, then count each character without sorting.
- Session 4 · Split normalization and counting into methods. Debug one wrong result with a breakpoint.
- Session 5 · Create a Git repo. Commit a console app that reports valid, blank and repeated IDs from a sample list.
- Session 6 · Rebuild the duplicate finder without notes. Explain how you handle whitespace and case.

**Checkpoint**  Pass all five Day 1 examples and describe each line. If syntax slows you down, repeat the exercise with email aliases.

[.NET 10 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) · [First C# program](https://learn.microsoft.com/en-us/training/paths/get-started-c-sharp-part-1/) · [C# guide](https://learn.microsoft.com/en-us/dotnet/csharp/)

## Week 2 · Collections and complexity

- Session 7 · Compare List, Dictionary and HashSet. Predict lookup cost and how each handles repeats.
- Session 8 · Solve Two Sum first with nested loops, then with a dictionary. Test two equal values.
- Session 9 · Use TryGetValue to group document counts by type. Decide how to represent unknown types.
- Session 10 · Solve Valid Anagram and test unequal lengths. Explain time and extra space.
- Session 11 · Read a synthetic JSON batch with System.Text.Json. Return counts per type and a separate list of bad rows.
- Session 12 · Re-solve Two Sum and explain why you check before inserting. Compare both solutions on paper.

**Checkpoint**  Process a new input without a tutorial. Explain why hash lookups are usually fast and what extra memory they cost.

[C# guide](https://learn.microsoft.com/en-us/dotnet/csharp/) · [MIT algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## Week 3 · JavaScript and the browser

- Session 13 · Use a browser console to compare let, const, strict equality, null and undefined with C# equivalents.
- Session 14 · Rewrite the duplicate-ID exercise in JavaScript. Compare Set with Map and practise array iteration.
- Session 15 · Build a semantic HTML page with a labelled input, a button and an empty list. Inspect the DOM.
- Session 16 · Practise map, filter and reduce on a batch of records. Explain which operations create new arrays.
- Session 17 · Wire the form to a submit handler. Add one list item per valid ID using textContent and show a clear inline error.
- Session 18 · Trace a click through event handling and rendering. Explain scope and show a closure that remembers a count.

**Checkpoint**  Enter fictional IDs using only the keyboard. Repeated IDs produce feedback and do not create a second row.

[JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting) · [HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content) · [Node.js](https://nodejs.org/en/download)

## Week 4 · CSS, TypeScript and promises

- Session 19 · Use the box model, Flexbox and Grid to make the list readable on a phone and a laptop.
- Session 20 · Install a current Node LTS release. Enable TypeScript strict mode and type a document and its possible statuses.
- Session 21 · Model success and failure as a discriminated union. Narrow it safely without using any.
- Session 22 · Predict the order of a synchronous log, a resolved promise and a timer. Practise async, await and try/catch.
- Session 23 · Turn a mocked JSON response into a typed list. Validate unknown input at runtime and implement a retry button.
- Session 24 · Do a short mock on character counts in C#. Explain what TypeScript can and cannot check once the page runs.

**Checkpoint**  Show loading, success and error states. Deliberately pass malformed JSON and handle it without crashing the page.

[CSS](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics) · [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html) · [Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)

## Week 5 · Model business rules in C#

- Session 25 · Draw allowed status changes. Model one document with a class, an enum and a private status setter.
- Session 26 · Solve Valid Parentheses with a stack. Trace the first mismatch and an unfinished sequence.
- Session 27 · Compare a class with a record. Make a small immutable input record and validate required fields.
- Session 28 · Practise two pointers with Valid Palindrome. State what stays true as the pointers move.
- Session 29 · Add Submit, RequestReview and Decide operations. Create xUnit tests for valid and forbidden transitions.
- Session 30 · Explain one guard clause and write a new failing test before repairing the code.

**Checkpoint**  A decision cannot happen twice. Demonstrate the failure with a test and explain why callers cannot set status directly.

[C# guide](https://learn.microsoft.com/en-us/dotnet/csharp/) · [xUnit tests](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit)

## Week 6 · Debug, test and refactor

- Session 31 · Handle missing files and invalid JSON separately. Decide which errors a user can fix.
- Session 32 · Solve Best Time to Buy and Sell Stock. Explain why one running minimum suffices.
- Session 33 · Compare a LINQ query with a loop. Inspect deferred execution by changing the source before enumeration.
- Session 34 · Practise sliding windows with Longest Substring Without Repeating Characters. Trace abba.
- Session 35 · Finish the batch tool. Add a README, example input, expected output and a regression test for a bug you found.
- Session 36 · Run a 35-minute mock on an unfamiliar array task. Explain your plan before typing and review the recording.

**Checkpoint**  From a clean checkout, run the tool and tests. Add a rejected-row count in 30 minutes without copying a solution.

[C# guide](https://learn.microsoft.com/en-us/dotnet/csharp/) · [xUnit tests](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit)

## Week 7 · React components and state

- Session 37 · Create a Vite React TypeScript project. Split a mock-up into a form, a list and a status badge.
- Session 38 · Render typed props and stable keys. Reorder two rows and explain why an array index can be a poor key.
- Session 39 · Build a controlled form with useState. Compare updating an object in place with creating a new one.
- Session 40 · Solve Move Zeroes in C#. Explain the invariant and test an array with no zeros.
- Session 41 · Connect the form to a local list. Lift shared state to the nearest common parent and derive visible counts.
- Session 42 · Rebuild a filterable list in 30 minutes. Explain what triggers a render and how state differs from a local variable.

**Checkpoint**  A new submission appears once. Counts stay correct when filtering, clearing the filter and sorting.

[React Learn](https://react.dev/learn) · [Vite](https://vite.dev/guide/)

## Week 8 · Routes and asynchronous UI

- Session 43 · Add list, submission and detail routes. Handle a missing record and a direct visit to a detail URL.
- Session 44 · Write a small async client over a local JSON fixture. Check response.ok and distinguish empty data from errors.
- Session 45 · Fetch on a selected ID change. Cancel or ignore stale responses on cleanup and test rapid navigation.
- Session 46 · Solve First Bad Version as a binary search over a mock predicate. Draw the remaining search range.
- Session 47 · Add loading, error, retry, empty and success views. Keep filter text in the URL so a refresh preserves it.
- Session 48 · Record a two-minute UI demo. Compare a derived value, an event handler and an effect using your code.

**Checkpoint**  A slower response for record A cannot overwrite record B. Browser back and refresh both restore a usable screen.

[React Router](https://reactrouter.com/start/declarative/installation) · [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [Effects in React](https://react.dev/learn/you-might-not-need-an-effect)

## Week 9 · SQL and relational modelling

- Session 49 · Install PostgreSQL locally or use a container. Create tables for documents, users and review decisions.
- Session 50 · Practise SELECT, WHERE, ORDER BY and LIMIT. Add a stable tie-breaker for equal timestamps.
- Session 51 · Add primary keys, foreign keys and a uniqueness constraint. Try a deliberately invalid insert.
- Session 52 · Solve Binary Search. Trace absent values, a singleton and both boundaries.
- Session 53 · Seed fictional data. Use INNER JOIN and LEFT JOIN to find unreviewed documents and users with no decisions.
- Session 54 · Write three queries without notes. Explain why putting a condition in WHERE can hide unmatched rows.

**Checkpoint**  Show that the database rejects an orphan decision. Return every document once even when it has multiple events.

[SQLBolt](https://sqlbolt.com/) · [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)

## Week 10 · HTTP and your first API

- Session 55 · Trace DNS, TCP, TLS and HTTP for an HTTPS request over TCP. Inspect a real request in developer tools.
- Session 56 · Solve Reverse Linked List. Draw the references before each update and test a one-node list.
- Session 57 · Create an ASP.NET Core Minimal API. Return a document by ID from memory and handle an unknown ID.
- Session 58 · Compare GET, POST, PUT and PATCH. Predict the effect of repeating each request in your own design.
- Session 59 · Add create, get and list endpoints. Validate input and save sample HTTP requests with expected status codes.
- Session 60 · Demonstrate a 201 with a resource location, a 400 for invalid input and a 404 for a missing ID.

**Checkpoint**  Make three requests from a terminal. Trace one through routing, validation, business logic and response serialization.

[Minimal API tutorial](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api?view=aspnetcore-10.0) · [HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)

## Week 11 · Persistence and integration tests

- Session 61 · Sketch the lifetime of a request. Explain scoped, transient and singleton dependencies using your API.
- Session 62 · Solve Linked List Cycle with slow and fast pointers. State why they eventually meet.
- Session 63 · Use Npgsql with a matching EF Core major version. Inspect a migration in a fresh test database separate from the SQL lab.
- Session 64 · Compare a projection with loading full objects. Look for repeated database queries in development logs.
- Session 65 · Replace in-memory storage. Add stable pagination and an integration test that creates, reads and lists a record.
- Session 66 · Restart the app and verify persistence. Give a five-minute demo and repeat a weak coding problem.

**Checkpoint**  A clean test database can be built from migrations. One automated test reaches the API and verifies persisted data.

[EF Core basics](https://learn.microsoft.com/en-us/ef/core/get-started/overview/first-app) · [PostgreSQL provider](https://www.npgsql.org/efcore/) · [Integration tests](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)

## Week 12 · Connect React to the API

- Session 67 · Write a shared example of a successful response and a validation error. Align JSON names, types and status values.
- Session 68 · Replace the fixture client with real create and detail calls. Prefer a dev proxy or restrict CORS to the local UI origin.
- Session 69 · Validate submissions on both sides. Preserve input after errors and prevent double clicks while a request is pending.
- Session 70 · Take a 35-minute C# mock on a new array or dictionary problem. Explain the trade-off and test boundaries.
- Session 71 · Run the browser-to-database flow. Save a short demo and a résumé draft. Use spare time on a simple SQL join.
- Session 72 · Use the first application checklist. If ready, apply to matching early-career roles. If blocked, retest one weakness next week.

**Checkpoint**  Create a record, refresh, find it again and explain each layer. Show a failed submission and recover without losing input.

[Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) · [Integration tests](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)

## Week 13 · Transactions and indexes

- Session 73 · Use GROUP BY, HAVING and COUNT to produce a backlog report. Check NULL handling.
- Session 74 · Solve Merge Sorted Array using two pointers. Test one empty input and repeated values.
- Session 75 · Use ROW_NUMBER to select each document’s most recent event. Resolve timestamp ties by event ID.
- Session 76 · Explore BEGIN, COMMIT and ROLLBACK. Model a failure between a status update and an audit insert.
- Session 77 · Generate 10,000 fictional rows. Compare EXPLAIN ANALYZE for a filtered, ordered query before and after an index.
- Session 78 · Explain index write costs. Redo one join and one earlier coding problem from memory.

**Checkpoint**  Prove rollback leaves both tables unchanged. Save actual query plans and explain the result even if the index was unused.

[PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html) · [CSES practice](https://cses.fi/problemset/)

## Week 14 · React forms and automated tests

- Session 79 · Separate editable form data from server results. Decide when to show validation and how to restore focus.
- Session 80 · Write Vitest cases for status labels, blank input and an invalid transition. Check both success and failure.
- Session 81 · Use React Testing Library to find controls by accessible role and label. Simulate a submission with user-event.
- Session 82 · Solve Valid Palindrome again without notes. Add a test for an input consisting only of punctuation.
- Session 83 · Build a review form with a required rejection reason. Mock the network and test a rejected request followed by a retry.
- Session 84 · Navigate by keyboard at 200% zoom. Fix a focus or contrast issue and document the before and after.

**Checkpoint**  A test catches a missing error message. A user can submit and retry entirely by keyboard.

[Vitest](https://vitest.dev/guide/) · [Accessibility](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility) · [React Learn](https://react.dev/learn)

## Week 15 · Access control and privacy

- Session 85 · Write an access matrix for a submitter, a different submitter and a reviewer. Specify who can see each record.
- Session 86 · Solve Maximum Depth of Binary Tree. Trace the base case and relate depth to call-stack space.
- Session 87 · Use framework authentication with local test identities. Explain authentication, roles and resource ownership.
- Session 88 · Practise breadth-first traversal with Binary Tree Level Order Traversal. Track the queue size by level.
- Session 89 · Add a reviewer decision endpoint and enforce resource policies. Test anonymous, wrong-owner and permitted access.
- Session 90 · Review logs and error responses for sensitive information. Explain 401, 403 and when to hide resource existence.

**Checkpoint**  Tests prove changing an ID cannot expose someone else’s record. Keep development-only identities out of deployment.

[Authorization](https://learn.microsoft.com/en-us/aspnet/core/security/authorization/introduction?view=aspnetcore-10.0) · [Integration tests](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)

## Week 16 · Sessions, permissions and UI

- Session 91 · Compare cookie and bearer authentication. Draw a same-origin request and where the server checks user identity.
- Session 92 · Use a framework-managed test login or local Identity accounts. Fetch the current user without exposing credentials.
- Session 93 · Render role-appropriate navigation. Distinguish logged out, forbidden and expired session states in the UI.
- Session 94 · Solve Number of Islands with DFS or BFS. Mark visited cells and test disconnected groups.
- Session 95 · Wire the review form to the API. With cookie sessions enable antiforgery protection for writes and test invalid submissions.
- Session 96 · Use Playwright to rehearse login, review and logout locally. Confirm private data is cleared on user change.

**Checkpoint**  Hiding a button is only a UI choice. Demonstrate a direct unauthorized request is denied and a valid user succeeds.

[Antiforgery](https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0) · [Authorization](https://learn.microsoft.com/en-us/aspnet/core/security/authorization/introduction?view=aspnetcore-10.0) · [Playwright](https://playwright.dev/docs/intro)

## Week 17 · Asynchronous work and retries

- Session 97 · Contrast a process, thread and task. Trace an awaited database call and the effect of blocking on its result.
- Session 98 · Solve Invert Binary Tree. Then find the minimum depth of a tree with one missing child.
- Session 99 · Add a fake classifier with a configurable delay, cancellation and deterministic output. Use invented metadata.
- Session 100 · Draw a queue timeline for success, timeout and retry. Identify which failures are temporary.
- Session 101 · Run a hosted worker that claims pending rows. Record attempts, cap retries and send exhausted cases to review.
- Session 102 · Demonstrate cancellation and one transient failure. Explain when a worker could abandon an in-progress job.

**Checkpoint**  Submission returns before classification finishes. Show a failed job reaches a visible state after a bounded number of tries.

[C# async](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/) · [Hosted services](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services?view=aspnetcore-10.0)

## Week 18 · Live status and resilient UI

- Session 103 · Draw the transitions for pending, processing, needs review and failed. Define which actions each screen offers.
- Session 104 · Implement a useReducer state machine for one complex view. Keep transient input separate from fetched results.
- Session 105 · Poll for updates, stop on a terminal state and clean up on navigation. Compare polling with server-sent events.
- Session 106 · Solve Course Schedule with indegrees. Explain what a cycle means for a workflow of dependent jobs.
- Session 107 · Show pending progress, a retryable error and final results. Use fake timers to test that polling stops.
- Session 108 · Force slow and out-of-order responses. Explain stale closures, dependencies and when a custom hook helps.

**Checkpoint**  No requests continue after leaving the page. A failed update is visible and can be retried safely.

[Effects in React](https://react.dev/learn/you-might-not-need-an-effect) · [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [Vitest](https://vitest.dev/guide/)

## Week 19 · Concurrency and duplicate delivery

- Session 109 · Write down what should happen when a client retries after losing the response. Define an idempotency key.
- Session 110 · Solve Kth Largest Element in an Array using a bounded heap. Explain the cost when k is small.
- Session 111 · Make client keys unique per user. Return the original result on identical retries and reject changed payloads.
- Session 112 · Compare locks, optimistic concurrency and unique constraints. Draw two reviewers reading the same version.
- Session 113 · Protect decisions with a concurrency token and a transaction. Test simultaneous decisions and duplicate submissions.
- Session 114 · Simulate an interrupted worker. Design a safe way to recover expired claims. Keep a test for duplicate delivery.

**Checkpoint**  Two competing reviews produce one final decision and one matching audit event. Explain how the losing request is handled.

[EF concurrency](https://learn.microsoft.com/en-us/ef/core/saving/concurrency) · [Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/)

## Week 20 · Two reviewers, one decision

- Session 115 · Open a document in two sessions. Write down what the second reviewer should see after a conflicting update.
- Session 116 · Carry a version field through the form. On a conflict, reload current data and explain what changed.
- Session 117 · Compare optimistic and confirmed updates. Keep the decision pending until the API confirms it.
- Session 118 · Solve Top K Frequent Elements with a dictionary and heap. Give time and space bounds.
- Session 119 · Add a keyboard-accessible history view. Script a two-session Playwright test that exercises a stale decision.
- Session 120 · Run a 40-minute React mock. Build a searchable list with an error state and explain state ownership.

**Checkpoint**  The losing reviewer can recover without a silent overwrite. Both sessions eventually show the same recorded decision.

[Playwright](https://playwright.dev/docs/intro) · [Accessibility](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility) · [Effects in React](https://react.dev/learn/you-might-not-need-an-effect)

## Week 21 · Ship a reproducible build

- Session 121 · Trace image, container, port, network and volume. Write down where database records survive a restart.
- Session 122 · Build the React assets and serve them from the same origin as the API. Check refresh on nested routes.
- Session 123 · Write a multi-stage Dockerfile. Keep secrets and development logins out of the image and repository.
- Session 124 · Solve Search in Rotated Sorted Array. Explain how you know which half is sorted.
- Session 125 · Use Compose for the app and database. Add a CI workflow that builds both projects and runs unit tests.
- Session 126 · Run from a clean folder. Break one test to verify CI, then fix it. Sketch an optional Azure deployment and rollback.

**Checkpoint**  One documented path starts the stack with local test data. Show green CI and explain a previous failure.

[Docker](https://docs.docker.com/get-started/) · [.NET CI](https://docs.github.com/en/actions/tutorials/build-and-test-code/net) · [Azure deployment](https://learn.microsoft.com/en-us/azure/app-service/quickstart-dotnetcore)

## Week 22 · Measure and fix a slowdown

- Session 127 · Measure a slow list view on a fixed dataset. Record request count, payload size and browser timings.
- Session 128 · Use React Profiler to find expensive renders. Compare server pagination with rendering every row at once.
- Session 129 · Add request IDs, structured logs and timing. Trace a slow call to a query or client-side render.
- Session 130 · Solve Longest Increasing Subsequence with a simple dynamic program. State the recurrence and base case.
- Session 131 · Improve one bottleneck and repeat the same workload. Compare median and p95 over repeated requests and note limitations.
- Session 132 · Show a before-and-after recording. Explain why caching, memoization or an index might have made things worse.

**Checkpoint**  Provide reproducible measurements and one evidence-based decision. A documented neutral result is acceptable.

[React Profiler](https://react.dev/reference/react/Profiler) · [Web performance](https://web.dev/learn/performance) · [OpenTelemetry](https://opentelemetry.io/docs/languages/dotnet/)

## Week 23 · System design and reliability

- Session 133 · Clarify users, traffic, document size and retention. Estimate average requests per second and a plausible peak.
- Session 134 · Draw browser, API, database and worker boundaries. Explain when object storage would help with real files.
- Session 135 · Study processes, memory, scheduling and deadlocks. Connect one concept to blocked workers or shared state.
- Session 136 · Solve Coin Change using dynamic programming. Test an unreachable total and an amount of zero.
- Session 137 · Design for a tenfold traffic increase. Discuss backpressure, queue depth, caching, rate limits and recovery from worker loss.
- Session 138 · Give a 30-minute design talk. Answer what happens when the database is unavailable after a user clicks Submit.

**Checkpoint**  Start with a simple system and name the measurement that would justify each proposed change.

[Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) · [OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/) · [Hosted services](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services?view=aspnetcore-10.0)

## Week 24 · Evaluate an AI feature

- Session 139 · Define a narrow classification task on invented text. Establish a keyword baseline and reserve unseen examples.
- Session 140 · Create 30 labelled fictional examples, including ambiguous cases. Split development and evaluation data before tuning.
- Session 141 · Define a typed result, an unknown class and a human review path. Treat all generated fields as untrusted.
- Session 142 · Solve Subsets by backtracking. Draw the decision tree for three values and explain the output size.
- Session 143 · Build a small React review panel comparing expected and predicted categories. Use a mock provider or approved local model.
- Session 144 · Compare errors, review rate and latency. Label simulated results clearly. Review the application and mock-interview checklist.

**Checkpoint**  Explain one wrong prediction, how a reviewer corrects it and when you would keep the simpler rule. No paid API is needed.

[Responsible AI use](https://docs.github.com/en/copilot/responsible-use) · [React Learn](https://react.dev/learn)

## Week 25 · Timed coding and debugging

- Session 145 · Review mistakes by cause. Select two weak patterns and choose fresh problems before opening any solutions.
- Session 146 · Run a 45-minute mock on prefix sums or sliding windows. Spend the final minutes on complexity and edge cases.
- Session 147 · Debug a seeded regression across the UI and API. Preserve a failing test and explain the root cause aloud.
- Session 148 · Practise recursive traversal and a graph variation. Compare recursive space with an explicit queue or stack.
- Session 149 · Run two 40-minute mocks with a break. Use one unfamiliar tree or graph task and one mixed array problem.
- Session 150 · Grade the recordings. Repeat the lowest scoring step and schedule a new variation in seven days.

**Checkpoint**  You can clarify, propose a baseline, improve it, code and test aloud. Record every hint needed and its cause.

[CSES practice](https://cses.fi/problemset/) · [MIT algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/) · [C# guide](https://learn.microsoft.com/en-us/dotnet/csharp/)

## Week 26 · Full-stack interview rehearsal

- Session 151 · Implement a debounced search field with loading, cancellation and empty states in 45 minutes.
- Session 152 · Implement an API filter with validation, stable pagination and one test in 45 minutes.
- Session 153 · Write a SQL query for the oldest pending item per owner. Explain an appropriate index and a tie-breaker.
- Session 154 · Solve Meeting Rooms II or an equivalent interval allocation problem. Compare a heap with a sorted event sweep.
- Session 155 · Add a priority field end to end on a branch. Cover database migration, validation, TypeScript, UI and regression tests.
- Session 156 · Explain your change to a reviewer. Describe deployment order, compatibility with old rows and how to revert it.

**Checkpoint**  Deliver the change within the weekend block or document the bottleneck and repeat a smaller variant.

[React Learn](https://react.dev/learn) · [Minimal API tutorial](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api?view=aspnetcore-10.0) · [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)

## Week 27 · Target-company practice

- Session 157 · Select two real vacancies. Check location, experience, coding languages and team-specific requirements.
- Session 158 · Run a mock in the expected format. If language support is unclear, ask the recruiter before changing languages.
- Session 159 · Practise four experience stories. Separate what you decided from what the wider team delivered.
- Session 160 · Give a 30-minute design answer for a different product such as a support ticket queue. Name one failure mode.
- Session 161 · Simulate a coding round and a stack-specific round. Take a break between them and ask for written feedback.
- Session 162 · Tailor résumé evidence to each vacancy. Apply or request a relevant referral when the readiness checks are met.

**Checkpoint**  For each role, show one matching project, one credible work story and a plan for the biggest remaining gap.

[Google hiring](https://www.google.com/about/careers/applications/how-we-hire/) · [Amazon SDE topics](https://amazon.jobs/content/en/how-we-hire/software-development-topics) · [Meta careers](https://www.metacareers.com/) · [Apple teams](https://www.apple.com/careers/us/work-at-apple.html)

## Week 28 · Interview loop and next decisions

- Session 163 · Review recent applications by stage. Decide whether targeting, résumé, coding or communication needs attention.
- Session 164 · Solve a fresh interview task. After the timer, implement the smallest improvement suggested by your review.
- Session 165 · Practise a live walkthrough from a React event through the API to a database commit and back.
- Session 166 · Prepare questions about onboarding, ownership, reviews, on-call expectations and work-life balance.
- Session 167 · Run a final loop with one coding exercise, one design discussion and two behavioural questions. Record separate scores.
- Session 168 · Plan the next two weeks from evidence. Compare offer components only if an offer exists. Keep applying while interviewing.

**Checkpoint**  You have a repeatable application and review routine. Repeat weak areas in short cycles until you have an acceptable offer.

[Google hiring](https://www.google.com/about/careers/applications/how-we-hire/) · [Amazon hiring](https://www.amazon.jobs/content/en/how-we-hire) · [Leadership Principles](https://www.amazon.jobs/content/en/our-workplace/leadership-principles)

