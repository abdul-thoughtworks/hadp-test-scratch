# Hello module spec

Purpose: the hello module greets a person by name.

## Requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: when the caller passes a name, the module returns the text `hello, <name>`. For example, given `Ada` it returns `hello, Ada`.
- How to check: call the module with `Ada` and confirm that the result is exactly `hello, Ada`.
- Source: design brief, FR-1.

### FR-2: A test proves FR-1

- Who: a developer working on the hello module.
- Result: the project has a behaviour test that calls the module with `Ada` and expects `hello, Ada`. The test passes against the module and fails if the greeting is changed.
- How to check: run the project's test script and confirm that the FR-1 test passes. Then change the greeting text and confirm that the test fails.
- Source: design brief, FR-2.
