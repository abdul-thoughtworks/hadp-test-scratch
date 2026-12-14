# Spec: hello module

Source: design brief, stage design of workflow sdlc-sample-ask@1.0.0.

## Functional requirements

1. **FR-1: Greet a name.** A caller of the hello module passes a name and gets back the text `hello, <name>`.
   - Check: call the module with `Ada`. The result is exactly `hello, Ada`.
   - Source: brief, FR-1.

2. **FR-2: Test proves the greeting.** A developer runs the project's single test script, and a behaviour test for FR-1 passes.
   - Check: the test calls the module with a name and asserts the exact text `hello, <name>`. If the module returns any other text, the test fails, and the test script exits non-zero.
   - Source: brief, FR-2.
