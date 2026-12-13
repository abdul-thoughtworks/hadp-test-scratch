# Spec: hello module

Source: design-stage brief, "Requirements" (FR-1, FR-2).

## Functional requirements

1. **FR-1: Greet a name.** A caller who gives the hello module a name gets back the text `hello, <name>`.
   - Example: given `Ada`, the module returns `hello, Ada`.
   - Check: call the module with `Ada` and assert the result equals `hello, Ada` exactly.
   - Source: brief, FR-1.

2. **FR-2: A test proves FR-1.** A developer who runs the project's test suite sees a passing behaviour test for FR-1.
   - Check: the test calls the module with `Ada` and asserts the result is `hello, Ada`. The test fails if the module returns anything else.
   - Source: brief, FR-2.
