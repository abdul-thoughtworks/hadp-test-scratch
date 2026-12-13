# Spec: hello module

Source: design brief of the sdlc-sample workflow, stage design (requirements FR-1 and FR-2).

## Functional requirements

### FR-1: Greet a name

- **Who:** A caller of the hello module.
- **Result:** When the caller gives a name, the module returns the text `hello, <name>`, with `<name>` replaced by the given name. Example: the name `Ada` gives `hello, Ada`.
- **How to check:** Call the module with `Ada` and check that the result is exactly `hello, Ada`.
- **Source:** Brief, FR-1.

### FR-2: A test proves the greeting

- **Who:** A developer who runs the project's test suite.
- **Result:** The suite has a behaviour test for FR-1. The test passes when the module returns `hello, <name>` and fails when it does not.
- **How to check:** Run the test suite and see the FR-1 test pass. Change the greeting text and see that test fail.
- **Source:** Brief, FR-2.
