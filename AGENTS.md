# File modifications

- Always use the native apply_patch tool for file edits.
- Use the built-in diff approval mechanism.
- Never request shell escalation to modify files.
- Never request escalation to access excluded files.
- Do not bypass filesystem restrictions through other tools.

# Validation and inspections

- Prefer targeted validation of modified files and affected functionality.
- Batch related changes before running validation.
- Do not run inspections after each individual file modification.
- Do not run full-project inspections, builds, or test suites unless explicitly requested or
  necessary to verify the changes.
- Avoid redundant validation across tools that check for the same issues.
- Reuse existing inspection results when they remain relevant.
- Only rerun failed checks after making changes relevant to those failures.
- Do not rerun successful checks unless subsequent changes could affect their results.
- Do not fix unrelated pre-existing warnings or errors unless explicitly requested.
- Keep command output concise and avoid repeatedly reading unchanged files or inspection reports.
- Report which checks were performed and which were skipped.
