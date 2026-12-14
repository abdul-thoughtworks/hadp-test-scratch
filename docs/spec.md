# Spec: hello module

Source: design-stage brief, "Requirements" (FR-1, FR-2).

## Functional requirements

### FR-1: Greet a name

- **Who:** A caller of the hello module.
- **Result:** When the caller passes a name, the module returns the text `hello, <name>`, where `<name>` is the name exactly as passed.
- **Check:** Call the module with `world`; the result equals `hello, world`.
- **Source:** Brief, FR-1.

### FR-2: A test proves the greeting

- **Who:** A developer who runs the project's test script.
- **Result:** The test run includes a behaviour test of FR-1 that passes when the module returns `hello, <name>` and fails when it does not.
- **Check:** Run the test script; the FR-1 test passes. Change the greeting text in the module; the same test fails.
- **Source:** Brief, FR-2.
