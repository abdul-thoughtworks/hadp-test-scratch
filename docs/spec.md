# Spec: hello module

Source: design-stage brief for the hello module (workflow sdlc-sample-gate@1.0.0, stage design).

## Functional requirements

1. **FR-1 Greet a name.** A caller of the hello module can pass a name and gets back the text `hello, <name>`.
   - Check: call the module with `Ada`; the result is exactly `hello, Ada`.
   - Source: brief, FR-1.

2. **FR-2 Test proves the greeting.** A developer can run the project's test script and see a test that passes only when the module returns `hello, <name>` for the name it was given.
   - Check: run the test script; the greeting test passes. Change the module's output (for example to `hi, <name>`); the same test fails.
   - Source: brief, FR-2.
