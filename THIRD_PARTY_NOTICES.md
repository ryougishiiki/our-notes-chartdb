# Third-party notices

## Haneoka source references

The official Master version-service and manifest contracts and the bounded
catalog probing strategy in this repository are adapted from
[haneoka-gakuen/haneoka](https://github.com/haneoka-gakuen/haneoka):

- `scripts/ingest/master.py` (`decode_master_version` and
  `discover_master_version`)
- `scripts/extract/master.py` (`validate_master_manifest` and Master table
  integrity/decryption flow)
- `scripts/ingest/apks.py` (`_resolve_catalog_version`)

Those references are licensed under the Mozilla Public License 2.0 (MPL-2.0).
The corresponding adapted Source Code Form in this repository is identified in
the file headers of `src/chartdb/master_protocol.py`, `src/chartdb/master.py`,
and `src/chartdb/catalog_version.py`. The MPL-2.0 text is retained at
[`LICENSES/MPL-2.0.txt`](LICENSES/MPL-2.0.txt). This notice does not make a
project-wide license claim for files that are not Haneoka-derived.

Haneoka is used only for comparison and an explicitly selected derived mirror
build. Official Master and catalog data remain the production authority; neither
repository is a runtime dependency.

## Cassiopeia Oracle source

The Oracle bundles unmodified TypeScript source from these Haneoka projects:

- [Cassiopeia](https://github.com/haneoka-gakuen/cassiopeia) at
  `204d8d53475442905c7998a704bc2380ecb05972`.
  [Source and upstream notices](tools/oracle/vendor/cassiopeia/) ·
  [MPL-2.0](tools/oracle/vendor/cassiopeia/LICENSE)
- [Cassiopeia Plugin for Our Notes](https://github.com/haneoka-gakuen/cassiopeia-plugin-our-notes) at
  `46ac13fd263ead3e2dbc16825a1ab253d6690ea4`.
  [Source](tools/oracle/vendor/cassiopeia-plugin-our-notes/) ·
  [MPL-2.0](tools/oracle/vendor/cassiopeia-plugin-our-notes/LICENSE)

The files were recovered from the pinned Git checkouts and verified against
their Git objects. [The source manifest](tools/oracle/vendor.json) records the
upstream commits, tree IDs and per-file SHA-256 checksums. The build verifies
those checksums before bundling the checked-in source.
