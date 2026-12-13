# Spec: hello module

Source: design brief of the hello module (stage design, workflow sdlc-sample-gate@1.0.0).

## Functional requirements

### FR-1: Greet a name

A caller of the hello module gets back the text `hello, <name>` when it passes a name.

- Check: given `"Ada"`, the module returns exactly `"hello, Ada"`.
- Source: brief, FR-1.

### FR-2: Behaviour test for FR-1

A developer who runs the test suite sees one behaviour test pass that calls the hello module with `"Ada"` and asserts the result is exactly `"hello, Ada"`.

- Check: the test runs through the module's public entry point, uses no mocks or spies, and fails when the module's output differs from `"hello, Ada"`.
- Source: brief, FR-2.
