# Spec: hello module

Source: design-stage brief for the hello module (workflow sdlc-sample-gate@1.0.0).

## Functional requirements

- **FR-1** A caller who gives the hello module a name gets back the greeting `hello, <name>`.
  For example, the name `Ada` returns exactly `hello, Ada`.
  Check: FR-2.
- **FR-2** An automated behaviour test calls the hello module with a name and passes only if the module returns exactly the expected greeting (for `Ada`, `hello, Ada`).
  Check: the test runs with the project's test script, and it fails if the greeting differs by even one character.
