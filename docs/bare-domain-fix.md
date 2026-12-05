# Fixing the bare domain (benculpin.com without www)

> **Done for benculpin.com on 5 Dec 2026.** What's set up now:
> - Cloudflare runs the DNS (zone `benculpin.com` in benculpin@gmail.com's
>   account, Free plan). Hover's nameservers are now `nancy.ns.cloudflare.com`
>   and `vin.ns.cloudflare.com`. Hover is still the registrar.
> - Records: `www` CNAME to `benculpin-com-next.pages.dev`; `benculpin.com`
>   and `*` (any other subdomain) A `192.0.2.1`, all proxied.
> - Redirect rule "Bare domain and other subdomains to www": any host but
>   `www.benculpin.com` gets a 301 to the same path on www, query kept.
> - Left alone: Bot Preference Sync is off, so `robots.txt` is the site's own;
>   AI crawler settings are "allow", as before. Hover's old forward is
>   still listed but does nothing now.
> - To undo: set Hover's nameservers back to `ns1.hover.com` / `ns2.hover.com`.
>
> **damkind.xyz: done the same way on 5 Dec 2026**, same nameservers, same
> redirect rule (to www.damkind.xyz). Hover's records were copied over as they
> were, including MX `smtp.google.com`, the Google and Webflow verification
> TXTs and `mail` CNAME (DNS only). Ben has closed the Dam Kind email, so those
> mail records can be deleted any time; they do no harm.
>
> The steps below are how it was done, kept for reference.

**The problem.** Typing `benculpin.com` (no www) into a browser can hang for
about 15 seconds. Links and search results are fine, because they use
`www.benculpin.com`.

**Why.** Your domain's address book (DNS) is at Hover. Hover sends
`benculpin.com` to its own forwarding service, which only works over plain
`http`. Browsers try the secure `https` first, wait, and time out. Checked
5 Dec 2026: `https://benculpin.com` gives nothing after 8 seconds;
`http://benculpin.com` forwards to www correctly.

**The fix.** Let Cloudflare run the address book instead of Hover. Cloudflare
already hosts the site, it's free, and it can forward the bare domain securely.
Hover still owns the domain: you keep renewing it there, and nothing is
bought. Nothing else uses this domain (no email records, checked 5 Dec 2026),
so there is nothing else to move.

It takes about 15 minutes of clicking, then up to a few hours to take effect.
The site stays up the whole time. It needs your sign-ins, which Claude can't
use, so do it together: open a Claude session, say "fix the bare domain", and
follow along.

## Steps

1. **Cloudflare:** sign in at dash.cloudflare.com as benculpin@gmail.com.
   Choose *Add a domain*, enter `benculpin.com`, pick the **Free** plan.
2. **Check the records Cloudflare found.** Keep exactly these and delete
   anything pointing at `216.40.34.41` (Hover's forwarder):
   - `www`: CNAME to `benculpin-com-next.pages.dev`, proxied (orange cloud)
   - `benculpin.com` (shown as `@`): A record `192.0.2.1`, proxied. This is
     a placeholder address; Cloudflare answers for it, so it never gets used.
3. **Forward the bare domain to www.** *Rules → Redirect Rules → Create from
   template → "Redirect from root to WWW"*. It should send
   `https://benculpin.com/*` to `https://www.benculpin.com/${1}` with a 301,
   keeping the path and query. Deploy it.
4. **Note the two nameservers** Cloudflare shows (names like
   `xxx.ns.cloudflare.com`).
5. **Hover:** sign in, open `benculpin.com`, then *DNS* / *Nameservers*.
   Replace `ns1.hover.com` and `ns2.hover.com` with Cloudflare's two names.
   Turn off any Hover forwarding for the domain.
6. **Wait.** Cloudflare emails when the domain is active (usually within an
   hour, at most a day). Then check:
   - `https://benculpin.com` and `https://benculpin.com/photography` land on
     the www pages straight away;
   - `https://www.benculpin.com` looks as before.

**If something looks wrong:** put Hover's nameservers back (`ns1.hover.com`,
`ns2.hover.com`) and everything returns to how it is today.

**Dam Kind:** `damkind.xyz` has the same problem and the same fix. Use the
Pages project `damkind-xyz-next` in step 2.
