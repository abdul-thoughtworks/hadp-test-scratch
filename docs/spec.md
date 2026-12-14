# Spec: hello module

Source: the job brief for the design stage (workflow sdlc-sample-ask@1.0.0), its requirements FR-1 and FR-2.

## Functional requirements

1. **FR-1: Greet a name.** A caller of the hello module passes a name and gets back the string `hello, <name>`.
   For example, the name `Ada` gives `hello, Ada`.
   - Check: call the module with `Ada` and confirm that the result is exactly `hello, Ada`.
   - Source: brief, FR-1.

2. **FR-2: A test proves the greeting.** A developer runs the project's test script and gets a passing test that calls the hello module with a name and expects `hello, <name>`.
   - Check: run the test script. The FR-1 test passes. Change the greeting in the module and run the script again; the same test now fails.
   - Source: brief, FR-2.
