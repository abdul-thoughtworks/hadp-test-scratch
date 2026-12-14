# Spec: hello module

Purpose: greet a caller by name.

Source of every requirement: the design-stage brief (workflow sdlc-sample-gate@1.0.0, stage design).

## Requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the exact string `hello, <name>`; given `Ada`, it returns `hello, Ada`.
- How to check: call the module with `Ada` and assert the result equals `hello, Ada`, with nothing before or after it.

### FR-2: An automated test proves FR-1

- Who: a developer or the CI pipeline.
- Result: the project's test script runs an automated behaviour test that calls the module with a name and passes only when the output exactly equals `hello, <name>`.
- How to check: run the project's test script; the FR-1 test runs and passes. Change the module's output (for example to `Hello, Ada`) and the same test fails.
