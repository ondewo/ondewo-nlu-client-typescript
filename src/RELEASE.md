# Release History

*****************

## Release ONDEWO NLU Typescript Client 7.9.0

### Improvements

* Tracking API Version [7.9.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/7.9.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )

*****************

## Release ONDEWO NLU Typescript Client 7.8.0

### Improvements

* Tracking API Version [7.8.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/7.8.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )

*****************

## Release ONDEWO NLU Typescript Client 7.6.1

### Bug Fixes

* [[OND236-120]](https://ondewo.atlassian.net/browse/OND236-120) Keycloak token refresh: a failed refresh no longer ends the background refresher for the life of the process. A network error, a timeout, a non-2xx status, a body that is not a JSON object, a missing `access_token` and a non-numeric `expires_in` are all reported as the typed Keycloak authentication error with the underlying error attached, and are retried with ONE shared full-jitter backoff (5 s doubling up to 300 s) that the per-call refresh honours as well. During a Keycloak outage only one token request is in flight instead of one per RPC, and a success resets the backoff.
* [[OND236-120]](https://ondewo.atlassian.net/browse/OND236-120) A token that is still valid keeps being served when its refresh fails inside the 30 s expiry leeway; only an EXPIRED token raises. A malformed token response changes no provider state, and a login response without a `refresh_token` is accepted (the previous one is kept).

### Improvements

* [[OND236-120]](https://ondewo.atlassian.net/browse/OND236-120) Offline-token start-up: the client configuration takes `refreshToken` (a handed-off Keycloak OFFLINE refresh token, appended LAST to every positional surface so existing callers are not rebound). With it the client starts with a `grant_type=refresh_token` exchange and never sends a password grant; a refused token is never answered with a password login. A Keycloak configuration needs a password or a refresh token.
* [[OND236-120]](https://ondewo.atlassian.net/browse/OND236-120) The token-endpoint HTTP timeout is 10 s, quoted Keycloak error bodies are cut at 500 characters, no credential appears in any log line or error message, and providers are shared per credential set through a hashed registry key. The `token_expiration_in_s` window is armed on both start-up paths.
* [[OND236-120]](https://ondewo.atlassian.net/browse/OND236-120) Behaviour aligned with ondewo-nlu-client-python and pinned by the shared cross-language Keycloak test catalogue ported to this SDK.
* Tracking API Version [7.6.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/7.6.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )

*****************

## Release ONDEWO NLU Typescript Client 7.6.0

### Improvements

* Tracking API Version [7.6.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/7.6.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )
* Generated with ondewo-proto-compiler 5.17.0 (protoc 35.1, `protoc-gen-grpc-web` 2.1.1). New runtime floors: `grpc-web` ^2.1.1 and `google-protobuf` ^4.0.3. grpc-web 2.1.1 limits a response to 4 MB by default: set `maxReceiveMessageSize` to receive more.

*****************

## Release ONDEWO NLU Typescript Client 7.4.0

### Improvements

* Tracking API Version [7.4.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/7.4.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )

*****************

## Release ONDEWO NLU Typescript Client 7.3.2

### Bug Fixes

* [[OND211-2443]](https://ondewo.atlassian.net/browse/OND211-2443) 7.3.1 shipped `api/google/api/annotations_pb.js`,
  which requires `../../google/api/http_pb.js`, without that file: loading any generated client module that reaches
  `annotations_pb` (every `ondewo/nlu/*_pb.js` / `*_grpc_web_pb.js` with an HTTP annotation) failed with
  `Cannot find module '../../google/api/http_pb.js'`. The proto compiler generated only the google protos the API
  imports directly; 5.15.6 follows their own imports too. Regenerated with ondewo-proto-compiler 5.15.6, so
  `api/google/api/http_pb.js` and `http_pb.d.ts` are shipped. Do not use 7.3.1.
* A new test (`tests/generatedModules.spec.ts`) requires every generated module and resolves every relative import in
  `api/` and in the entry point, so a missing stub fails CI.

*****************

## Release ONDEWO NLU Typescript Client 7.3.1

### New Features

* [[OND211-2443]](https://ondewo.atlassian.net/browse/OND211-2443) `createGrpcWebEndpoint({ host, port, useSecureChannel, withCredentials })`
  (`auth/grpcWebEndpoint`, re-exported from `auth/offlineTokenProvider` and the package entry point) builds the
  `hostname` URL and the client options a generated `*Client` / `*PromiseClient` takes. `https://` is the default;
  `useSecureChannel: false` builds `http://` and logs a warning naming `host:port`; a bare IPv6 host is bracketed;
  `host`, `port` and both flags are validated (`'false'` is refused, not read as `true`).
* TLS in a browser is the browser's TLS: the server certificate is checked against the browser / OS trust store and a
  client certificate (mutual TLS) comes from the browser's certificate store. A config carrying a non-empty
  `grpcCert` / `grpcClientCert` / `grpcClientKey` (or `grpc_cert` / `grpc_client_cert` / `grpc_client_key`) is
  therefore refused with an error naming the field, never the value; empty values are ignored. `withCredentials: true`
  lets a cross-origin call present the browser's client certificate. No error message renders a refused value.
* README section "TLS, mutual TLS and certificates": modes, the Envoy side of mutual TLS, a test PKI with openssl,
  security notes and troubleshooting. Documented gap: the generated clients need `XMLHttpRequest`, so gRPC calls run
  in browsers only; in Node.js only the Keycloak `login` helper is usable and there is no Node.js path for a custom CA
  or client certificate.

### Bug Fixes

* [[OND211-2443]](https://ondewo.atlassian.net/browse/OND211-2443) `OfflineTokenProvider` no longer leaks its tokens
  when logged: `JSON.stringify`, `console.log` and `util.inspect` of a provider (also nested in another object) render
  the access and refresh tokens as `***REDACTED***`. `getAuthorizationHeader()` is unchanged.

### Improvements

* Tests: the endpoint helper's edge cases, including calls through the real grpc-web runtime with a recording
  `XMLHttpRequest`, and the token redaction. `tests/releaseNotes.spec.ts` pins the RELEASE.md heading spelling the
  Makefile slices, a `*****` separator ending every section, and non-empty notes for the version being released.
* RELEASE.md: every section now ends at its separator (the last one ran to the end of the file).
* Tracking API Version [7.3.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/7.3.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )

*****************

## Release ONDEWO NLU Typescript Client 7.3.0

### Improvements

* Tracking API Version [7.3.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/7.3.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )

*****************

## Release ONDEWO NLU Typescript Client 7.2.0

### Improvements

* Tracking API Version [7.2.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/7.2.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )

*****************

## Release ONDEWO NLU Typescript Client 7.1.3

### Bug Fixes

* **7.1.0, 7.1.1 and 7.1.2 could not deserialize a single string field.** The generated `_pb.js` modules call
  `reader.readStringRequireUtf8()`, a method that does not exist in `google-protobuf` 3.21.4 -- which
  this package pinned EXACTLY. Every `deserializeBinary` on a message carrying a string threw
  `TypeError: reader.readStringRequireUtf8 is not a function`. The pin is `4.0.2` now; no generated
  code and no proto content changed.
* **A guard was added, because nothing here could see it.** The `.proto` sources, the generated code,
  the auth suite and its 100% coverage gate were all correct -- the generated code and the RUNTIME
  DEPENDENCY simply disagreed, and only decoding a real message exercises that seam.
  `tests/bundleStringRoundTrip.spec.ts` round-trips a string with multi-byte characters and is
  verified falsifiable: against google-protobuf 3.21.4 it reports 0 passed, 2 failed with that exact
  TypeError.

*****************

## Release ONDEWO NLU Typescript Client 7.1.2

### Bug fixes

* [[OND211-2418]](https://ondewo.atlassian.net/browse/OND211-2418) **The retry cadence introduced
  in 7.1.1 polled the token endpoint once a second for the whole of an outage.** Re-arming the loop
  fixed the dead-timer half of the defect and exposed a second one: the re-arm went through
  `scheduleRefresh(undefined)`, which falls back to `MIN_REFRESH_DELAY_IN_S` (1 s). One client at
  1 Hz is harmless; ondewo runs **one client per call container**, so the clients whose refreshes
  fail together then retry together -- the same thundering-herd shape as the login burst the
  offline-token hand-off exists to remove.
* **The failure path now backs off, and it jitters.** The ceiling grows `5 s * 2 ** (failures - 1)`
  up to a `300 s` cap, and the actual wait is drawn uniformly from `[base, ceiling]`. The jitter is
  the load-bearing half -- a shared ladder without it keeps N clients in lockstep however long the
  delays get. A successful refresh resets the counter, and the `stopped` and deadline guards still
  bound every re-arm.
* **An `onRefreshError` handler that throws no longer kills the refresh loop**, and its error no
  longer escapes the timer callback as an `unhandledRejection` -- which Node terminates the process
  on by default.
* The healthy schedule is untouched: the counter is zero unless a refresh has actually failed, so a
  client that never fails computes exactly the delays 7.1.1 did. The login options take a new
  optional `randomFraction` for the jitter, defaulting to `Math.random`, so a test can make a retry
  delay exact.

*****************

## Release ONDEWO NLU Typescript Client 7.1.1

### Bug fixes

* [[OND211-2418]](https://ondewo.atlassian.net/browse/OND211-2418) **A single failed background refresh permanently ended proactive token renewal.** `refresh()` re-arms the timer on its last line -- after the `await` that performs the token request -- so when that request threw, `scheduleRefresh()` was never reached and the timer callback's `catch` returned without re-arming. One transient answer from the token endpoint (a 502 from a proxy, a DNS blip, a restarting Keycloak) therefore ended background renewal for the life of the provider, leaving every later token to the stale-token/`UNAUTHENTICATED` fallback. The `catch` now re-arms via `scheduleRefresh(undefined)`, bounded by `MIN_REFRESH_DELAY_IN_S` so a persistently failing endpoint is retried at a floor rather than in a hot loop; the `stopped` and deadline guards still apply, so a stopped provider re-arms nothing.
* The spec now asserts the re-arm and the recovery, and is verified falsifiable -- removing the re-arm fails exactly that test. The same defect and fix landed in the python, typescript, js, nodejs and angular NLU clients.
* *This section was reconstructed after the fact: 7.1.1 shipped to npm and was tagged, but its notes never reached `RELEASE.md`, so the GitHub release body came out empty. See the 7.1.2 note on the release preflight.*

*****************

## Release ONDEWO NLU Typescript Client 7.1.0

### Improvements

* Tracking API Version [7.1.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/7.1.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )

*****************

## Release ONDEWO NLU Typescript Client 7.0.1

### Bug Fixes

* [[OND221-2830]](https://ondewo.atlassian.net/browse/OND221-2830) Regenerated with [ondewo-proto-compiler 5.13.0](https://github.com/ondewo/ondewo-proto-compiler/releases/tag/5.13.0).
* [[OND221-2830]](https://ondewo.atlassian.net/browse/OND221-2830) The hand-written `auth/` surface is now re-exported from the generated public-api barrel. It was compiled and shipped inside the package but nothing re-exported it, so importing a symbol from the package root did not resolve and consumers could only deep-import the module. The re-export is emitted by the compiler, so it survives the regeneration that rewrites the barrel on every build.
* [[OND221-2830]](https://ondewo.atlassian.net/browse/OND221-2830) Tooling: `conventional-pre-commit` now runs before `giticket` at the commit-msg stage - with giticket first, its `[OND221-2830] fix: ...` rewrite was no longer valid Conventional Commits and every commit on a ticket branch failed. `README.md` is prettier-ignored where `.prettierrc` sets `useTabs` and markdownlint's MD010 de-tabs the same blocks, and the codegen `docker run` invocations no longer pass `-it`, which fails outside a TTY.

*****************
## Release ONDEWO NLU Typescript Client 7.0.0

### Breaking Changes
 * Tracking API Version [7.0.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/7.0.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )
 * BREAKING: the `Login` RPC and its `LoginRequest` / `LoginResponse` messages are removed, together with the `POST /v2/login` HTTP binding. Authentication is Keycloak-only - obtain an access token from Keycloak and send it as the `Authorization: Bearer &lt;token&gt;` header on every call.
 * Migration: construct the client with `keycloak_url`, `realm`, `client_id`, `user_name` and `password` in the `ClientConfig` and it mints and refreshes the token itself. The identity used must be exempt from 2FA, so create one with `CreateProjectTechnicalUser` and pass its `username` (not an e-mail). `CheckLogin` is not affected and remains the way to probe whether a token is still valid.
 * Also in this release: session-feedback CRUD and analytics RPCs on `Sessions`, full notification CRUD on `Users`, and remote-operation container logs/status RPCs on `Operations`.


*****************
## Release ONDEWO NLU Typescript Client 6.14.0

### Improvements
 * Tracking API Version [6.14.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.14.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.13.0

### Improvements
 * Tracking API Version [6.13.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.13.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.12.0

### Improvements
 * Tracking API Version [6.12.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.12.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.11.0

### Improvements
 * Tracking API Version [6.11.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.11.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.10.0

### Improvements
 * Tracking API Version [6.10.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.10.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.9.0

### Improvements
 * Tracking API Version [6.9.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.9.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.8.0

### Improvements
 * Tracking API Version [6.8.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.8.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.7.0

### Improvements
 * Tracking API Version [6.7.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.7.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.6.0

### Improvements
 * Tracking API Version [6.6.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.6.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.5.0

### Improvements
 * Tracking API Version [6.5.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.5.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.4.0

### Improvements
 * Tracking API Version [6.4.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.4.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.3.0

### Improvements
 * Tracking API Version [6.3.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.3.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.2.0

### Improvements
 * Tracking API Version [6.2.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.2.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.1.0

### Improvements
 * Tracking API Version [6.1.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.1.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 6.0.0

### Improvements
 * Tracking API Version [6.0.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/6.0.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 5.0.0

### Improvements
 * Tracking API Version [5.0.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/5.0.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 4.9.0

### Improvements
 * Tracking API Version [4.9.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/4.9.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 4.8.0

### Improvements
 * Tracking API Version [4.8.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/4.8.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 4.7.0

### Improvements
 * Tracking API Version [4.7.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/4.7.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 4.6.0

### Improvements
 * Tracking API Version [4.6.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/4.6.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 4.5.0

### Improvements
 * Tracking API Version [4.5.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/4.5.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 4.4.0

### Improvements
 * Tracking API Version [4.4.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/4.4.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 4.3.0

### Improvements
 * Tracking API Version [4.3.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/4.3.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 4.2.0

### Improvements
 * Tracking API Version [4.2.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/4.2.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 4.1.0

### Improvements
 * Tracking API Version [4.1.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/4.1.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 4.0.0

### Improvements
 * Tracking API Version [4.0.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/4.0.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 3.5.2

### Improvements
 * Tracking API Version [3.5.2](https://github.com/ondewo/ondewo-nlu-api/releases/tag/3.5.2) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 3.4.0

### Improvements
 * Tracking API Version [3.4.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/3.4.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 3.3.0

### Improvements
 * Tracking API Version [3.3.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/3.3.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 3.2.0

### Improvements
 * Tracking API Version [3.2.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/3.2.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 3.1.0

### Improvements
 * Tracking API Version [3.1.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/3.1.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 3.0.0

### Improvements
 * Tracking API Version [3.0.0](https://github.com/ondewo/ondewo-nlu-api/releases/tag/3.0.0) ( [Documentation](https://ondewo.github.io/ondewo-nlu-api/) )


*****************
## Release ONDEWO NLU Typescript Client 2.13.0

### Improvements
 * Update to NLU client version tag 2.13.0
 * [[OND211-2039]](https://ondewo.atlassian.net/browse/OND211-2039) - Implemented automated release for GitHub and NPM
 * [[OND211-2039]](https://ondewo.atlassian.net/browse/OND211-2039) - Added pre-commit hooks and adjusted files to them


*****************
## Release ONDEWO NLU Typescript Client 1.0.0

### New Features
 * Update to NLU client version tag 1.0.0
 * Tracks https://github.com/ondewo/ondewo-nlu-api release tag 1.0.0.

*****************
