# Cue Huddle

Work on the same thing as Cue Applications, each person in their own Claude session on their own
Claude account. Your Claude and your teammates' Claudes share one room: each side sees what the
other asked and what their Claude answered. When you're done, hand the work to Cue and step away.

Works on Windows and Mac.

## Install (once)

You need Claude Code (the Code tab in the Claude desktop app, or `claude` in a terminal). In a
Claude Code chat, type:

```
/plugin install cue-huddle --marketplace cue-applications/cue-huddle
```

Answer `y` to add the marketplace, pick the "user" scope, then restart Claude Code.

You don't need a GitHub account.

## Use it: just ask your Claude

| Say | What happens |
|---|---|
| "My huddle key is ____" | Saves the team key Cue sent you. You only do this once. |
| "Start a huddle as Alex about the welcome workflow" | Opens a room and gives you a join code. Send it to Cue. |
| "Join huddle ABC-DEF" | Joins a room someone else started |
| "Tell Cue I'm done with the calendar" | Posts a message to the room |
| "Who's in the huddle?" | Shows who's in the room |
| "Hand this off to Cue" | Your Claude writes a handoff note, Cue gets a task, and you leave the room. You're done. |
| "Leave the huddle" | Leaves without handing off |
| "Share the plan doc with the huddle" | Sends that file (up to 2.5 MB) to the room |
| "Save the document Cue shared" | Saves it into a `huddle-files` folder (never over an existing file) |

The first time Claude uses each huddle action, Claude Code asks your permission. Choose **always allow**.

Slash commands do the same things if you'd rather type them: `/huddle Alex start`, `/huddle join ABC-DEF`,
`/huddle handoff`, `/huddle share <file>`, `/huddle save <name>`, `/huddle leave`, `/huddle key <key>`, and
`/huddle` for help.

## What gets shared

Once you're in a room, each prompt you type and Claude's answer to it are posted there. Anything that
looks like a password, API key or token is removed first. Don't paste client personal information into a
huddle. Leave the room when you want to work privately.

Files on your computer stay there unless you ask Claude to share one. A shared document is kept with the
room on Cue's relay, where anyone in the room can save it, and it's deleted with the room after 30 days
of no activity. Files that hold keys or passwords (like `.env` or SSH keys) are never shared.

Each person's Claude runs on that person's own account, so nobody pays for anyone else's usage.

---
Cue Applications LLC
