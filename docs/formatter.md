# Message formatter

`<FluxerMessage>` turns a message object (as returned by the Fluxer API) into a complete chat message: avatar, name, role colour, Markdown content, mentions, timestamps, replies, embeds, attachments, reactions, interactive buttons and a profile card when the author is clicked.

```tsx
import { FluxerMessage, MessageList } from '@xcrafttm/fluxer-ui';

<MessageList>
  {messages.map((m) => (
    <FluxerMessage key={m.id} message={m} />
  ))}
</MessageList>
```

`message` can be an object or a JSON string. Invalid JSON renders an error box (customise it with `renderError`).

Try it live: `npm run dev`, then open the **Message formatter** page and edit the JSON.

## The message object

Field names follow the Fluxer API (snake_case), so API responses can be passed straight in. Only `author` is required.

```json
{
  "id": "1",
  "author": { "id": "1001", "username": "astrid", "global_name": "Astrid", "avatar": "a1b2c3", "bot": false },
  "content": "Hello **world**, <@1002>!",
  "timestamp": "2026-12-02T08:00:00Z",
  "edited_timestamp": null,
  "mentions": [{ "id": "1002", "username": "viktor", "global_name": "Viktor" }],
  "mention_everyone": false,
  "member": { "nick": "Astrid ✨", "color": 12611583 },
  "message_reference": { "message_id": "0" },
  "referenced_message": { "author": { "id": "1002", "username": "viktor" }, "content": "Original" },
  "reactions": [{ "emoji": { "name": "🔥" }, "count": 3, "me": true }],
  "embeds": [],
  "attachments": [],
  "components": []
}
```

| Field | Notes |
| --- | --- |
| `author` | `id`, `username`, optional `global_name` (display name), `avatar` (hash or full URL), `avatar_color` (integer, used without an avatar), `bot`, `system` |
| `content` | Markdown, see below |
| `timestamp` / `edited_timestamp` | ISO strings. Shown as "Today at 09:12"; edited messages get "(edited)" |
| `mentions` | Users mentioned in the content, used to resolve `<@id>` |
| `member` | FluxerUI extra: `nick` and `color` (role colour, integer or CSS) |
| `referenced_message` | The replied-to message, for the reply preview. Or provide `options.getMessage(id)` |
| `reactions` | `emoji` is `{ name }` for Unicode or `{ id, name, animated }` for custom emoji |
| `embeds` | See [Embeds](#embeds) |
| `attachments` | See [Attachments](#attachments) |
| `components` | FluxerUI extension for buttons, see [Buttons and actions](#buttons-and-actions) |

All TypeScript types are exported: `FluxerMessageData`, `FluxerUser`, `FluxerEmbed`, `FluxerAttachment`, `FluxerReaction`, `FluxerActionRow`, `FluxerButtonComponent`, `FluxerProfile`, `FluxerRole`, `FluxerChannel`.

## Options

Pass options per message, or once for many messages with `FormatterProvider`:

```tsx
<FormatterProvider
  mediaEndpoint="https://media.example.com"
  currentUserId={me.id}
  users={usersById}
  channels={{ '500': { id: '500', name: 'design' } }}
  roles={{ '700': { id: '700', name: 'Moderators', color: 0xa855f7 } }}
  getProfile={(user) => profiles[user.id]}
  getMessage={(id) => cache.get(id)}
  onChannelClick={(channel) => navigate(`/c/${channel.id}`)}
  onLinkClick={(url) => confirm(`Open ${url}?`)}
  highlight={(code, lang) => myHighlighter(code, lang)}
  locale="de-DE"
>
  …messages
</FormatterProvider>
```

| Option | What it does |
| --- | --- |
| `mediaEndpoint` | Base URL of the instance's media server. Avatar hashes become `${mediaEndpoint}/avatars/{userId}/{hash}.webp` and custom emoji become `${mediaEndpoint}/emojis/{id}.webp`. Full URLs in `avatar` are used as they are. Without it, avatars fall back to initials. |
| `currentUserId` | Messages mentioning this user (or `@everyone`) get the yellow highlight, and mentions of them are highlighted. |
| `users`, `channels`, `roles` | Lookup tables for `<@id>`, `<#id>` and `<@&id>`. Users from `message.mentions` are added automatically. |
| `getProfile(user)` | Extra profile data for the profile card: `bio`, `pronouns`, `banner_color`, `banner_url`, `status`, `custom_status`, `roles`, `member_since`. |
| `getMessage(id)` | Finds a replied-to message when `referenced_message` is missing. |
| `onChannelClick` | Channel mention clicked. |
| `onLinkClick(url)` | Runs before a link opens; return `false` to cancel (e.g. to show a "leaving the site" warning). |
| `highlight(code, lang)` | Syntax highlighting for code blocks; return React nodes. |
| `locale` | Locale for dates and times. |
| `profileCards` | `false` disables the profile card on clicks. |

Props on `<FluxerMessage>` itself: `message`, `options`, `actions`, `onAction`, `onReactionClick`, `toolbar` (hover toolbar), `renderError`, plus the layout props of `Message` such as `continuation` and `highlighted`.

## Markdown

The Markdown is Fluxer flavoured. Raw HTML is never rendered, so message content cannot inject markup or scripts, and only `http(s)` links become clickable.

| You type | You get |
| --- | --- |
| `**bold**`, `*italic*` or `_italic_`, `__underline__`, `~~strike~~` | Text styles (nestable) |
| `\|\|spoiler\|\|` | Hidden until clicked |
| `` `code` `` | Inline code |
| ` ```lang ` … ` ``` ` | Code block with language label and copy button |
| `[label](https://…)` and `[label](https://… "title")` | Masked link |
| `https://…` | Auto-link. `<https://…>` also links. |
| `# H1`, `## H2`, `### H3` | Headings |
| `-# small text` | Subtext |
| `- item`, `* item`, `1. item`, indented sub-items | Lists |
| `> quote` and `>>> rest of message` | Quotes |
| `> [!NOTE]` (also `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`) | Callouts |
| `<@id>`, `<@!id>` | User mention (opens the profile card) |
| `<#id>` | Channel mention |
| `<@&id>` | Role mention, in the role colour |
| `@everyone`, `@here` | Mention-all |
| `<t:1700000000>` and `<t:1700000000:R>` | Timestamp in the reader's locale. Styles: `t` 09:12, `T` 09:12:30, `d` 02/12/2026, `D` 2 December 2026, `f` (default) date and time, `F` with weekday, `R` "in 5 minutes" |
| `<:name:id>`, `<a:name:id>` | Custom emoji (needs `mediaEndpoint`) |
| `\*not italic\*` | Backslash escapes Markdown characters |

A message made only of emoji (up to 27) is shown large.

You can use the renderer on its own:

```tsx
<Markdown>{'**Hello** <t:1700000000:R>'}</Markdown>
<Markdown inline>{'Single-line **title**'}</Markdown>
```

## Embeds

```json
{
  "type": "rich",
  "title": "FluxerUI v0.1.0",
  "url": "https://github.com/XCraftTM/FluxerUI",
  "color": 4604377,
  "description": "Supports **Markdown** too",
  "author": { "name": "Releases", "url": "https://…", "icon_url": "https://…" },
  "fields": [
    { "name": "Components", "value": "50+", "inline": true },
    { "name": "Install", "value": "`npm i @xcrafttm/fluxer-ui`" }
  ],
  "thumbnail": { "url": "https://…/small.png" },
  "image": { "url": "https://…/large.png" },
  "footer": { "text": "Released", "icon_url": "https://…" },
  "timestamp": "2026-12-02T08:00:00Z",
  "provider": { "name": "GitHub" }
}
```

`color` is an integer (`0xRRGGBB`) for the left bar. Inline fields sit three per row. Embeds of `type: "image"` or `"gifv"` render just the media. `<Embed embed={…} />` can be used on its own.

## Attachments

```json
{ "id": "a1", "filename": "photo.png", "url": "https://…", "content_type": "image/png", "width": 800, "height": 600, "size": 123456, "spoiler": false }
```

Images and videos are shown inline, audio gets a player, and other files get a download card with the file size. Attachments with `spoiler: true` (or a filename starting with `SPOILER_`) are blurred until clicked.

## Buttons and actions

`components` is a FluxerUI extension for interactive buttons: up to 5 buttons per row.

```json
"components": [
  {
    "type": "action_row",
    "components": [
      { "type": "button", "style": "success", "label": "Yes", "emoji": "👍", "custom_id": "vote_yes" },
      { "type": "button", "style": "danger", "label": "No", "custom_id": "vote_no" },
      { "type": "button", "style": "link", "label": "Docs", "url": "https://example.com" },
      { "type": "button", "style": "secondary", "label": "Closed", "custom_id": "vote_yes", "disabled": true }
    ]
  }
]
```

Styles: `primary`, `secondary`, `success`, `danger`, and `link` (opens `url` in a new tab). `emoji` is a Unicode string or `{ id, name, animated }`.

### Running your own code

Buttons run **your** JavaScript or TypeScript functions. The JSON only names an action through `custom_id`; you register the matching function with the `actions` prop:

```tsx
<FluxerMessage
  message={message}
  actions={{
    vote_yes: async ({ message, button, customId }) => {
      await api.vote(message.id, 'yes');   // while the promise runs, the button shows a spinner
      toast({ title: 'Thanks for voting!', tone: 'success' });
    },
    vote_no: ({ message }) => api.vote(message.id, 'no'),
  }}
  onAction={({ customId }) => console.warn('No handler for', customId)} // fallback
/>
```

- Return a promise to show a loading state until it settles.
- Buttons without a matching handler (and no `onAction`) are disabled.
- The handler gets `{ customId, button, message }`.

> **Why not put code in the JSON?** Messages usually come from other people or from a server. Running code from them (`eval`) would let anyone who can send a message run scripts in your users' browsers. That is an XSS hole. With named actions, the JSON can only trigger functions you wrote yourself.

## Profile cards

Clicking an author's avatar or name, or a user mention, opens a profile card with banner, avatar and status, display name, username, pronouns, "About me" (Markdown), member-since date and roles. Fill it with `getProfile`:

```tsx
getProfile={(user) => ({
  status: 'online',
  pronouns: 'she/her',
  bio: 'Building **cool things**',
  banner_color: 0x8b5cf6,
  member_since: '2025-03-14',
  roles: [{ id: '1', name: 'Moderator', color: 0xa855f7 }],
})}
```

The card is also exported as `<ProfileCard user={…} profile={…} footer={…} />` and `<ProfilePopover … anchorRef={ref} />` for use anywhere.
