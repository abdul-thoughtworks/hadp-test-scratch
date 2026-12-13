# Spec: hello module

Source: design stage brief, workflow sdlc-sample-ask@1.0.0.

## Functional requirements

FR-1. Greeting (source: brief, FR-1)
- Who: a caller of the hello module.
- Result: given a name, the module returns the text `hello, <name>`.
- Check: calling it with `Ada` returns exactly `hello, Ada`.

FR-2. Proof by test (source: brief, FR-2)
- Who: any developer running the project's test script.
- Result: one behaviour test calls the hello module with a name and passes only if the module returns `hello, <name>` for that name.
- Check: the test passes against a correct module and fails if the returned text is changed (for example to `hi, Ada`).
