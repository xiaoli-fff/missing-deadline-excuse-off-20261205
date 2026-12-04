import { mkdirSync, writeFileSync } from "node:fs";

// The line is assembled from a plain array of clause strings passed
// through a small pipeline of named transform functions: trim each
// clause, drop any empty ones, join them with a single space, then
// guarantee the line ends with a full stop. No builder class, no
// per-clause roles — the shape is just data plus a function pipeline.
const CLAUSES: string[] = [
  "Gary from QA approved my pull request at 4:58,",
  "then the merge conflict ate the whole feature",
  "and left only the commit message saying sorry.",
];

// The single-space separator between clauses, named so the join
// rule is explicit and changeable in one place.
const JOIN_SEPARATOR = " ";

function trimClauses(clauses: string[]): string[] {
  return clauses.map((clause) => clause.trim());
}

function dropEmpty(clauses: string[]): string[] {
  return clauses.filter((clause) => clause.length > 0);
}

function joinWithSpaces(clauses: string[]): string {
  return clauses.join(JOIN_SEPARATOR);
}

function ensureTerminalPunctuation(line: string): string {
  return line.endsWith(".") ? line : `${line}.`;
}

function entryLine(): string {
  return ensureTerminalPunctuation(
    joinWithSpaces(dropEmpty(trimClauses(CLAUSES))),
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine(), "utf8");
