# Hello module spec

Purpose: the hello module greets a person by name.

## Functional requirements

1. **FR-1** The hello module returns the greeting `hello, <name>` for a given name.
   - Example: given `"Ada"`, it returns `"hello, Ada"`.
   - Check: FR-2's test calls the module with `"Ada"` and asserts that the result equals `"hello, Ada"`.
   - Source: design brief, FR-1.

2. **FR-2** The project's test suite contains a behaviour test that proves FR-1.
   - Check: run the project's test script. The test passes against the module, and it fails if the module returns anything other than `"hello, Ada"` for `"Ada"`.
   - Source: design brief, FR-2.
