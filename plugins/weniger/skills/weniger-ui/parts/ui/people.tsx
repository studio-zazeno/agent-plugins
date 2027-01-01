import "./weniger.css";
import * as React from "react";

export interface Person {
  name: string;
  /** The address of a photo. Without one the initials stand there. */
  photo?: string;
  /** The one who looks: dark, so found at once. */
  you?: boolean;
}

const WORDS = { you: (name: string) => `${name}, you`, more: (count: number) => (count === 1 ? "and 1 other" : `and ${count} others`) };

export interface PeopleProps {
  /** What they do together: "Who works on this". */
  label: string;
  people: Person[];
  /** How many rounds at most, the last one with the rest. */
  most?: number;
  words?: Partial<typeof WORDS>;
  className?: string;
}

const initials = (name: string) => {
  const words = name.trim().split(/\s+/);
  return [words[0], words.length > 1 ? words[words.length - 1] : ""].map((word) => [...word][0] ?? "").join("").toUpperCase();
};

/** Who takes part: round initials or photos that overlap a little. */
export function People({ label, people, most = 5, words, className }: PeopleProps): React.ReactElement {
  const say = { ...WORDS, ...words };
  const shown = people.length > most ? most - 1 : people.length;
  // Who looks is never one of the rest.
  const you = people.findIndex((person) => person.you);
  const first = you >= shown ? [...people.slice(0, shown - 1), people[you]] : people.slice(0, shown);
  const rest = people.length - first.length;
  return (
    <ul className={["weniger-people", className].filter(Boolean).join(" ")} aria-label={label}>
      {first.map((person, i) => {
        const name = person.you ? say.you(person.name) : person.name;
        return (
          <li key={i} title={name} data-you={person.you ? "" : undefined}>
            {person.photo ? <img src={person.photo} alt="" /> : <span aria-hidden="true">{initials(person.name)}</span>}
            <span className="weniger-hidden">{name}</span>
          </li>
        );
      })}
      {rest > 0 ? (
        <li>
          <span aria-hidden="true">+{rest}</span>
          <span className="weniger-hidden">{say.more(rest)}</span>
        </li>
      ) : null}
    </ul>
  );
}
