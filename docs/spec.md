# Spec: hello module

Source: design-stage brief of workflow sdlc-sample@1.0.0.

## Functional requirements

- **FR-1** A caller can pass a name to the hello module and get back the greeting `hello, <name>`.
  - Check: given `"Ada"`, the module returns exactly `"hello, Ada"`.
  - Source: brief, FR-1.

- **FR-2** A developer can run one automated behaviour test that proves FR-1.
  - Check: the test calls the module with `"Ada"` and asserts the result equals `"hello, Ada"`. It passes against the module and fails when the greeting text changes.
  - Source: brief, FR-2.
