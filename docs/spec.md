# Spec: hello module

Source: design-stage brief, workflow sdlc-sample-ask@1.0.0.

## Functional requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the string `hello, <name>`.
- Check: call the module with `"Ada"`; the result equals exactly `"hello, Ada"`.
- Source: brief, FR-1.

### FR-2: Automated test proves FR-1

- Who: a developer running the project's test script.
- Result: the test suite has a behaviour test that calls the hello module with `"Ada"` and expects `"hello, Ada"`.
- Check: run the test script; the test passes. Change the module so it returns any other string; the same test fails.
- Source: brief, FR-2.
