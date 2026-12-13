# Spec: hello module

Source: design-stage brief, workflow sdlc-sample-gate@1.0.0 ("Requirements" section).

## Functional requirements

### FR-1: Greet a name

- Who: a caller of the hello module.
- Result: given a name, the module returns the text `hello, <name>`. For example, the name `Ada` gives `hello, Ada`.
- Check: call the module with `Ada` and confirm the result is exactly `hello, Ada`.
- Source: brief, FR-1.

### FR-2: A test proves the greeting

- Who: a developer working on the hello module.
- Result: the project has an automated behaviour test that calls the module with a name and passes only when the result is exactly `hello, <name>`.
- Check: run the project's test script and see the greeting test pass. Change the module's greeting text, run the script again, and see that test fail.
- Source: brief, FR-2.
