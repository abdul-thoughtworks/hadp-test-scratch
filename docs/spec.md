# Spec: hello module

Source: design brief of the workflow sdlc-sample-ask@1.0.0, stage design.

## Functional requirements

1. **FR-1: Greet a name.** A caller of the hello module passes a name and gets back the text `hello, <name>`, where `<name>` is the name passed in, unchanged.
   - Check: call the module with `world` and confirm the result is exactly `hello, world`.
   - Source: brief, FR-1.

2. **FR-2: A test proves the greeting.** A developer runs the project's test script and sees a passing test that calls the hello module with a name and asserts the result is exactly `hello, <name>`.
   - Check: run the test script. The FR-1 test passes. Change the greeting text in the module and the same test fails.
   - Source: brief, FR-2.
