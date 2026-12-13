# Spec: hello module

Source: design stage brief (sdlc-sample@1.0.0, stage design).

## Functional requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the exact string `hello, <name>`. Given `Ada`, it returns `hello, Ada`.
- Check: call the module with `Ada`. The result is exactly `hello, Ada`, with no extra characters or whitespace.
- Source: brief, FR-1.

### FR-2: A test proves FR-1

- Who: anyone who runs the project's test script.
- Result: an automated behaviour test calls the hello module with a name and checks that the greeting matches `hello, <name>` exactly. The test passes.
- Check: run the project's test script. The FR-1 test runs and passes. If the module's output changes (for example to `Hello, Ada`), the test fails.
- Source: brief, FR-2.
