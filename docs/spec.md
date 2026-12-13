# Spec: hello module

Source: design stage brief, "Requirements" (FR-1, FR-2).

## Functional requirements

1. **FR-1** (source: brief, FR-1): A caller of the hello module can pass a name and gets back the text `hello, <name>`.
   - Check: call the module with `Ada` and see that it returns exactly `hello, Ada`.

2. **FR-2** (source: brief, FR-2): A developer can run one automated test that proves FR-1.
   - Check: run the project's test script and see that the hello test passes. Then change the greeting in the module and see that the test fails.
