import { mkdirSync, writeFileSync } from "node:fs";

// The joke is assembled by a small builder: each clause is an object
// tagged with the role it plays, and the builder folds the ordered
// clauses into one line with a reducer, so the line is built by
// accumulation rather than by naming each clause in a template.
type ClauseRole = "opener" | "twist" | "payoff";

interface Clause {
  role: ClauseRole;
  text: string;
}

class EntryBuilder {
  private clauses: Clause[] = [];

  add(role: ClauseRole, text: string): this {
    this.clauses.push({ role, text });
    return this;
  }

  build(): string {
    return this.clauses.reduce(
      (line, clause) => (line === "" ? clause.text : `${line} ${clause.text}`),
      "",
    );
  }
}

function entryLine(): string {
  return new EntryBuilder()
    .add("opener", "Gary from QA approved my pull request at 4:58,")
    .add("twist", "then the merge conflict ate the whole feature")
    .add("payoff", "and left only the commit message saying sorry.")
    .build();
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine(), "utf8");
