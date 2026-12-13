# Spec: hello module

Source: design-stage brief, workflow sdlc-sample-gate@1.0.0 ("Writes the spec of the hello module").

## Functional requirements

- **FR-1** A caller of the hello module gets the text `hello, <name>` back when it greets a name.
  - Check: greeting the name `Ada` returns exactly `hello, Ada`.
  - Source: brief, FR-1.

- **FR-2** A developer who runs the module's test suite sees a test that proves FR-1 pass.
  - Check: the suite has a test that greets a name and asserts the exact text `hello, <name>`. The test passes against the module and fails when the greeting text is changed.
  - Source: brief, FR-2.
