# Hello module spec

Purpose: the hello module returns a greeting for a given name.

## Requirements

1. **FR-1 Greet a name.** A caller gives the hello module a name and gets back the exact string `hello, <name>`. For example, the name `Ada` gives `hello, Ada`. Check: call the module with `Ada` and confirm the result equals `hello, Ada`. (Source: design brief, FR-1.)
2. **FR-2 Test proves the greeting.** The project's test command runs an automated test that passes only when the module returns `hello, <name>` for the name it is given. Check: run the test command and see this test pass. Then change the greeting format, run the test again and see it fail. (Source: design brief, FR-2.)
