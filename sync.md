# Research and Gramps Desktop

Open Research and choose an event, note, source or citation. Edit record saves a revision. History shows earlier values. These edits are separate from profile fields and GEDCOM exports.

For an existing matching MyHeritage import, follow [the application bridge instructions](https://github.com/Boughmark/boughmark#two-way-research-sync) before editing. The bridge needs a trusted matching Gramps XML export, stable identifiers and a closed SQLite desktop tree. It runs manually from Linux over SSH. Preview, review differences, apply and preview again. A clean run has zero pending changes.

Different fields can merge. When the same field differs on both sides, preserve both drafts and reconcile them before retrying. Do not reimport a tree to resolve a conflict. Additions, deletions, family links and photos are outside this sync. Keep both database backups.
