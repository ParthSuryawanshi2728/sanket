
# Review rules

Sanket uses spaced review to help learners remember signs.

Each sign has a review box from 1 to 5. The box decides how many
days pass before the sign is due again.

## Review intervals

| Box | Days until next review |
|---|---:|
| 1 | 1 |
| 2 | 2 |
| 3 | 4 |
| 4 | 7 |
| 5 | 14 |

## Moving between boxes

- A correct answer moves the sign up one box.
- Box 5 is the highest box. A correct answer in Box 5 keeps it there.
- A wrong answer moves the sign back to Box 1.
- A new sign starts from Box 1 before its first answer.

## When a sign is due

The next review day is calculated by adding the box interval
to the sign's lastSeen day.

A sign is due when its next review day is today or earlier.

Only signs that have been seen can be due.

When several signs are due, the most overdue sign comes first.
Signs with the same due date are sorted by slug.

The optional limit returns only the first requested number of signs.

## Updating progress

When an answer is applied:

- firstSeen stays unchanged for an existing sign.
- lastSeen becomes the answer day.
- correct increases by one only for a correct answer.
- The box changes according to the answer.

A new sign gets firstSeen and lastSeen set to the answer day.

## XP

Reviewing a sign gives 1 XP. XP is handled by `awardXp`
using the `review` event. The review rules do not award XP themselves.

## Dates

All dates use the local calendar day in `YYYY-MM-DD` format.
Date calculations use the shared `addDays` function.
