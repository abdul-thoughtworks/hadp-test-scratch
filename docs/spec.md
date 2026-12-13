# Spec: hello module

Source: design brief for the hello module (stage design, workflow sdlc-sample-ask@1.0.0).

## Functional requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the text `hello, <name>`; for the name `Ada` it returns exactly `hello, Ada`.
- Check: call the module with `Ada` and compare the returned value with `hello, Ada` for exact equality.
- Source: brief, FR-1.

### FR-2: Test proves the greeting

- Who: a developer running the project's test script.
- Result: one behaviour test calls the hello module with a name and passes only when the result is exactly `hello, <name>`.
- Check: run the test script; the FR-1 test passes. Change the greeting text in the module; the same test fails.
- Source: brief, FR-2.
