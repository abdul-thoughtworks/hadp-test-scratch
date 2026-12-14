# Spec: hello module

Source: design-stage brief (sdlc-sample@1.0.0, stage design).

## Functional requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the text `hello, <name>`. For example, `Ada` returns `hello, Ada`.
- Check: call the module with `Ada` and assert that it returns exactly `hello, Ada`.
- Source: brief, FR-1.

### FR-2: A test proves the greeting

- Who: a developer running the project's test script.
- Result: the test suite includes a behaviour test for FR-1, and the test passes.
- Check: run the project's test script. It reports the FR-1 test as passed, and the test fails if the greeting is changed.
- Source: brief, FR-2.
