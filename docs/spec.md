# Spec: hello module

Source: design brief, workflow sdlc-sample-gate@1.0.0, stage design.

## Functional requirements

1. **FR-1: Greet a name.** A caller of the hello module passes a name and gets back the text `hello, <name>`.
   - Check: call the module with `Ada`; the result equals `hello, Ada` exactly.
   - Source: brief, FR-1.

2. **FR-2: A test proves the greeting.** A developer runs the project's test suite, and a behaviour test of FR-1 passes.
   - Check: the test calls the module with a name and asserts the result equals `hello, <name>`. The test fails when the greeting text changes.
   - Source: brief, FR-2.
