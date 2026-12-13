# Spec: hello module

Each requirement names who acts, the result they can observe, and how to check it.

## Functional requirements

1. **FR-1 Greet a name.**
   - Who: a caller of the hello module.
   - Result: the caller passes a name and gets back the text `hello, <name>`.
   - Check: call the module with `Ada`; the result is exactly `hello, Ada`.
   - Source: design brief, FR-1.

2. **FR-2 A test proves the greeting.**
   - Who: a developer who runs the project's test suite.
   - Result: the suite has a test that passes only when the module returns `hello, <name>` for the given name.
   - Check: run the test suite; the test passes. Change the module to return any other text; the same test fails.
   - Source: design brief, FR-2.
