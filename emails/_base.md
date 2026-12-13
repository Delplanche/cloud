# Delplanche transactional email templates

Standalone HTML templates, table-based for mail-client compatibility with
inline styles that mirror the site's design language:

- warm linen canvas `#F5F3EF`, card `#FBFAF7`
- ebony ink `#1C1D1F`, muted ink `#6B6A65`, moss accent `#2A4736`
- monospace metadata (`ui-monospace, SFMono-Regular, Menlo, monospace`)
- serif headings (`Georgia, 'Times New Roman', serif`)
- 1px gridlines, 8px rounded cards, generous vertical spacing

Placeholders use `{{double_braces}}`:
`{{client_name}}`, `{{company}}`, `{{domain}}`, `{{ticket_ref}}`,
`{{received_at}}`, `{{message_excerpt}}`, `{{window_start}}`, `{{window_end}}`,
`{{panel_url}}`, `{{webmail_url}}`, `{{docs_url}}`, `{{contact_url}}`,
`{{node_name}}`, `{{ip_address}}`, `{{deployed_at}}`.

Files:
- `onboarding-welcome.html` — client onboarding & setup initiation
- `contact-autoreply.html` — secure contact auto-reply
- `deployment-complete.html` — technical handoff / deployment complete
- `uptime-kuma-alert.html` — monitoring alert
- `email-signature.html` — personal signature

The colours are the site's tokens from `src/styles.css`; the mails the site
itself sends are built in `src/lib/mail-templates.server.ts`.
