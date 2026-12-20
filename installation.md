# First installation

Use a trusted computer with Git and Docker Compose v2. These commands start a local preview. The first completed setup becomes the owner.

```sh
git clone https://github.com/Boughmark/boughmark.git
cd boughmark
docker compose config --quiet
docker compose up -d --build --wait
docker compose ps
```

Open [localhost](http://localhost:8741) on the same host. Set a unique password and pair an authenticator. Add a passkey in Security and store recovery codes outside the host. Test a new sign-in before importing anything.

For remote access, read [the gateway guide](https://github.com/Boughmark/boughmark/blob/main/GATEWAY.md) first. Use one stable HTTPS hostname, a private network and console approval for the initial owner. A passkey is bound to the site where you enrolled it. Keep container ports private.

Stop with `docker compose stop`. Preserve the volumes when upgrading or troubleshooting.
