# Spec: hello module

Source: design-stage brief, "Requirements" (FR-1, FR-2).

## Functional requirements

1. **FR-1: Greet a name.** A caller who passes a name to the hello module gets back the exact text `hello, <name>`, where `<name>` is the name it passed in.
   - Check: call the module with `Ada`; the result is exactly `hello, Ada`.
   - Source: brief, FR-1.

2. **FR-2: A test proves the greeting.** A developer who runs the project's test suite sees a test that passes when the module returns `hello, <name>` for a given name. The test fails if it returns anything else.
   - Check: run the test suite and the FR-1 test passes. Change the module's output (for example to `hi, <name>`), run the suite again, and that test fails.
   - Source: brief, FR-2.
