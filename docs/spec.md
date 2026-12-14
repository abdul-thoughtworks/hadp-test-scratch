# Spec: hello module

Source: design-stage brief, workflow sdlc-sample-gate@1.0.0, stage design.

## Functional requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the text `hello, <name>`, with `<name>` replaced by the given name.
- Check: call the module with `world`; the returned text is exactly `hello, world`.
- Source: brief, requirement FR-1.

### FR-2: A test proves the greeting

- Who: a developer who runs the project's test script.
- Result: one behaviour test calls the module through its public entry point and passes only when the returned text is exactly `hello, <name>` for the given name.
- Check: run the test script; the FR-1 test passes. Change the greeting text in the module; the same test fails.
- Source: brief, requirement FR-2.
