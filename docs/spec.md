# Spec: hello module

Source: design-stage brief, workflow sdlc-sample-ask@1.0.0 ("Requirements: FR-1, FR-2").

## Functional requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: when the caller passes a name, the module returns the text `hello, <name>`, where `<name>` is the name exactly as given. For example, `Ada` returns `hello, Ada`.
- Check: call the module with `Ada` and assert that the return value equals `hello, Ada`, character for character.
- Source: brief, FR-1.

### FR-2: A test proves the greeting

- Who: a developer working on the hello module.
- Result: the project's test script includes a behaviour test that calls the module through its public entry point and asserts the exact output from FR-1. The test passes when FR-1 holds and fails when the output differs (for example `Hello, Ada` or `hello Ada`).
- Check: run the project's single test script and see the FR-1 test pass. Then change the greeting text and see that test fail.
- Source: brief, FR-2.
