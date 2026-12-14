# Spec: hello module

## Functional requirements

- **FR-1**: A caller of the hello module gets back the greeting `hello, <name>` for the name it passes in.
  - Example: given `Ada`, the module returns `hello, Ada`.
  - Check: call the module with `Ada` and assert the result equals `hello, Ada` exactly.
  - Source: design brief, FR-1.

- **FR-2**: A developer can run an automated test that passes only when FR-1 holds.
  - Check: run the test suite. The FR-1 test passes. Change the module's output (for example to `hi, Ada`) and the same test fails.
  - Source: design brief, FR-2.
