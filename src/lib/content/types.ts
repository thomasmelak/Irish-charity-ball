/**
 * A piece of copy that is still waiting on the committee.
 * Rendered with a "TBC" highlight in draft mode, and plainly once draft mode is off.
 * Use `null` instead when there is nothing to show yet: the site prints "Coming soon".
 */
export type Tbc = { tbc: string };
export type Copy = string | Tbc | null;

export const tbc = (text: string): Tbc => ({ tbc: text });

export type Source = { label: string; url: string };
