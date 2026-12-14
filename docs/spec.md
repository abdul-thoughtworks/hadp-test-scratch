# Spec: hello module

Source: design brief for the hello module (stage design, workflow sdlc-sample-gate@1.0.0).

## Functional requirements

1. **FR-1 Greet a name.** A caller gives the hello module a name and gets back the text `hello, <name>`.
   - Check: given `"Ada"`, the module returns exactly `"hello, Ada"`.
   - Source: brief, FR-1.

2. **FR-2 Prove the greeting by a behaviour test.** A developer runs the project's test script, and a behaviour test calls the hello module through its public entry point and passes only when the result is `hello, <name>`.
   - Check: the test passes with `"Ada"` giving `"hello, Ada"`; it fails if the module returns any other text.
   - Source: brief, FR-2.
