# Spec: hello module

Purpose: the hello module returns a greeting for a given name.

Source: design brief of stage design, workflow sdlc-sample-gate@1.0.0.

## Functional requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the exact string `hello, <name>`. For example, given `Ada` it returns `hello, Ada`.
- How to check: call the module with `Ada` and check that the result equals `hello, Ada`, with no extra characters.
- Source: brief, FR-1.

### FR-2: A behaviour test proves FR-1

- Who: a developer or the CI pipeline.
- Result: the test suite has an automated behaviour test that calls the hello module with a name and checks that the returned string exactly equals `hello, <name>`.
- How to check: run the project's test script. The FR-1 test runs and passes. If the module's output changes (for example to `Hello, Ada`), the test fails.
- Source: brief, FR-2.
