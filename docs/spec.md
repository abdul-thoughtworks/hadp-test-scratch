# Spec: hello module

Source: design stage brief, sdlc-sample-gate@1.0.0.

## Functional requirements

1. **FR-1 Greet a name.** A caller who passes the name `<name>` to the hello module gets back the text `hello, <name>`.
   - Check: call the module with `Ada`; the result is exactly `hello, Ada`.
   - Source: brief, FR-1.

2. **FR-2 Test proves the greeting.** A developer who runs the project's test script sees a passing test that calls the hello module with a name and expects `hello, <name>`.
   - Check: run the test script; the test passes. Change the greeting in the module; the same test fails.
   - Source: brief, FR-2.
