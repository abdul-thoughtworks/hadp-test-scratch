# Hello module spec

Purpose: the hello module returns a greeting for a given name.

## Requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the string `hello, <name>`. For example, given `Ada` it returns `hello, Ada`.
- Check: call the module with `Ada`. The returned value must be exactly `hello, Ada`.
- Source: design brief, FR-1.

### FR-2: A test proves the greeting

- Who: a developer running the project's test script.
- Result: an automated behaviour test calls the module with a name and passes only when the returned greeting matches exactly.
- Check: run the test script. The test calls the module with `Ada` and asserts the result is exactly `hello, Ada`. It passes against a correct module, and it fails if the module returns anything else (for example `Hello, Ada` or `hello Ada`).
- Source: design brief, FR-2.
