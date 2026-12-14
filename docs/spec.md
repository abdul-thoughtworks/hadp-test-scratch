# Spec: hello module

Source: design brief for the hello module (stage design, workflow sdlc-sample-gate@1.0.0).

## Functional requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the text `hello, <name>`; for the name `Ada` it returns exactly `hello, Ada`.
- Check: call the module with `Ada` and compare the return value to `hello, Ada`.
- Source: brief, requirement FR-1.

### FR-2: A test proves the greeting

- Who: a developer of the hello module.
- Result: the project's test script runs a behaviour test of FR-1. The test passes when the module returns `hello, <name>` and fails when it returns anything else.
- Check: run the test script and see the FR-1 test pass; change the greeting text and see that test fail.
- Source: brief, requirement FR-2.
