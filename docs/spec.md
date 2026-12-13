# Hello module spec

Purpose: the hello module greets a person by name.

## Functional requirements

- **FR-1** — Given a name, the hello module returns the greeting `hello, <name>`.
  - Who: a caller of the hello module.
  - Result: given `"Ada"`, it returns `"hello, Ada"`.
  - Check: call the module with `"Ada"` and compare the return value to `"hello, Ada"`.
  - Source: design stage brief, FR-1.

- **FR-2** — An automated test proves FR-1.
  - Who: a developer running the project's test suite.
  - Result: a test calls the hello module with `"Ada"` and passes only when the return value is `"hello, Ada"`.
  - Check: run the test suite; the test passes. Change the greeting and run it again; the test fails.
  - Source: design stage brief, FR-2.
