# Hello module spec

Purpose: the hello module greets a person by name.

## Requirements

1. **FR-1: Greet a name.** A caller passes a name to the hello module and gets back the string `hello, <name>`. Check: call it with `"Ada"` and confirm the result is exactly `"hello, Ada"`. Source: design brief, FR-1.
2. **FR-2: A test proves FR-1.** A developer runs the project's test script and sees a behaviour test pass. The test calls the hello module with `"Ada"` and asserts the result is `"hello, Ada"`. Check: the test passes against the module and fails if the greeting changes. Source: design brief, FR-2.
