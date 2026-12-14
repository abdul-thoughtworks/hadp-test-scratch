# Spec: hello module

Source: design-stage brief, workflow sdlc-sample@1.0.0.

## Functional requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the text `hello, <name>`.
- Check: greeting `"Ada"` returns exactly `"hello, Ada"`.
- Source: brief, FR-1.

### FR-2: A test proves the greeting

- Who: a developer running the project's test script.
- Result: one behaviour test calls the hello module with `"Ada"` and passes only when the module returns `"hello, Ada"`.
- Check: the test passes against the module, and fails when the module returns any other text.
- Source: brief, FR-2.
