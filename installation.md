# First installation

Use a trusted computer with Git and Docker Compose v2. These commands start a local preview. The first completed setup becomes the owner.

```sh
git clone https://github.com/Boughmark/boughmark.git
cd boughmark
docker compose config --quiet
docker compose up -d --build --wait
docker compose ps
```

Open [localhost](http://localhost:8741) on the same host. Set a unique password and pair an authenticator. Open the top-right avatar, select Security, add a passkey and store recovery codes outside the host. Test a new sign-in before importing anything.

When a passkey has been registered, choose **Sign in with a passkey** or use the visible **Password & 2FA** form. The account avatar contains appearance, security and sign-out controls.

In the tree, press `/` or select **Find a person**. Use **Escape** to dismiss search results. The generation selector sets how far the view extends above and below the selected person. **Fit tree** shows the entire selected branch. **Center** returns to the selected person at normal size.

For remote access, read [the gateway guide](https://github.com/Boughmark/boughmark/blob/main/GATEWAY.md) first. Use one stable HTTPS hostname, a private network and console approval for the initial owner. A passkey is bound to the site where you enrolled it. Keep container ports private.

Stop with `docker compose stop`. Preserve the volumes when upgrading or troubleshooting.

### Restrictive checkout permissions

The original v0.1.0-alpha image copies the checkout permissions. With a restrictive umask such as 077, the non-root process may be unable to read the application. Version v0.2.0-alpha normalizes read permissions inside the image. For the original tag, clone into a new directory with `(umask 022 && git clone --branch v0.1.0-alpha https://github.com/Boughmark/boughmark.git)`. The subshell affects only the public source checkout. Keep private settings, media and backups restricted.

## Compare families privately

Owners can open **Connections → My tree** for possible duplicates and co-parents who have a child in common without a partner link. Names are compared without case or accents. Conflicting known birth years exclude duplicate candidates. Shared relatives help rank matches. Namesakes can be different people and spelling variants may be missed. Review up to 500 suggestions per comparison. Confirm, dismiss or undo a decision without changing the source records.

Within five minutes of signing in, use **Invite another family** to create a one-use link. Send it privately to someone who can already reach your server. It expires after seven days. The link allows one submission and grants no account or browsing access. Revoke unused links in Connections.

The invited family chooses a UTF-8 plain GEDCOM file up to 16 MB. Prepare a consented subset first. The browser previews names, birth years and relationships from named individuals and family records, up to 5,000 people and 15,000 links. The owner receives only those details after consent. Photos, notes and the original file stay on the guest device. Reopen Connections and select the received family to review matches and related people. This is a one-time comparison. The owner can remove it and its decisions. Older copies may remain in backups.
