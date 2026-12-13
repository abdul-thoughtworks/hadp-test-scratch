# Spec: hello module

Source: design-stage brief, workflow sdlc-sample@1.0.0.

## Functional requirements

1. **FR-1: Greet a name.** A caller of the hello module who passes a name gets back the text `hello, <name>`, with the given name in place of `<name>`.
   - Check: call the module with `world`; the result is exactly `hello, world`.
   - Source: brief, FR-1.

2. **FR-2: Test proves the greeting.** A developer who runs the project's test script sees an automated behaviour test pass, and that test asserts the FR-1 result through the module's public entry point.
   - Check: run the test script; the FR-1 test passes. Change the greeting text in the module; the same test fails.
   - Source: brief, FR-2.
