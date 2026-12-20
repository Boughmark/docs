# Prove recovery before upgrading

From the application checkout, create and check a snapshot.

```sh
docker compose exec -T backup python backup.py now
docker compose exec -T backup python backup.py check
```

The default local installation keeps 14 successful copies on the same host. Protect these like the live database. Copy verified snapshots and deployment settings to encrypted storage at another location. Keep recovery credentials separate.

Follow [the isolated restore procedure](https://github.com/Boughmark/boughmark/blob/main/RECOVERY.md). Use a new volume and a separate loopback port. Check sign-in, viewer restrictions, family links, original photo bytes, research history and the sync baseline. Never point a rehearsal at the active Gramps tree. Preserve the live volume until the restored copy is verified.
