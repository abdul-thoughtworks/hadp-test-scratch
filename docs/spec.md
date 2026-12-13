# Spec: hello module

Source: design brief for the hello module (stage design, workflow sdlc-sample@1.0.0).

## Functional requirements

1. **FR-1 Greet a name.** A caller of the hello module that passes a name gets back the text `hello, <name>`, where `<name>` is the exact name it passed.
   - Check: call the module with `world`; the result equals `hello, world`.
   - Source: brief, requirement FR-1.

2. **FR-2 Automated proof of the greeting.** A developer who runs the project's test script sees a behaviour test pass that calls the hello module with a name and checks that the result equals `hello, <name>`.
   - Check: run the test script; the hello test passes. Change the greeting text in the module; the same test fails.
   - Source: brief, requirement FR-2.
