# Hello module spec

Source: brief /jobs/design_write-spec-a1/brief.md (run sdlc-sample-gate, stage design, step write-spec).

## Functional requirements

1. **FR-1:** A caller of the hello module can pass a name to the greeting and gets back the text "hello, <name>".
   Check: call the greeting with the name "Ada". It returns exactly "hello, Ada".

2. **FR-2:** A developer can run an automated test that proves FR-1.
   Check: the test calls the greeting with a sample name and checks that the output matches "hello, <name>" exactly. It passes when the output matches and fails when it does not.
