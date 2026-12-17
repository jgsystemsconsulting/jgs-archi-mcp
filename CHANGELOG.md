# Changelog

## v1.1.0 (2026-12-17)

Adds multi-model targeting (`get-models` plus optional `modelId` scoping across model tools), read-only model conformance validation (`validate-model` checking relationship legality, viewpoint conformance, visual nesting, semantic attributes, and orphans), type-refactoring and merge tools (`change-element-type`, `change-relationship-type`, `merge-elements` with `dryRun` support), a dynamic machine-readable metamodel resource (`archimate://reference/archimate-metamodel.json`), strict viewpoint ID validation on view creation and updates, relationship `documentation` create/read parity, partial compound-command rollback protection, and optional `dryRun` previews across mutation tools plus filesystem `allowedPathRoots` allowlist controls (74 tools, 15 resources).

## v1.0.0 (2026-09-22)

Initial public release. JGS Archi Bridge is an Eclipse plugin for Archi that embeds an HTTP server speaking the Model Context Protocol (MCP), enabling AI agents to query, analyse, and modify ArchiMate models through natural language.

- 69 MCP tools across querying, searching, creating, layout, routing, quality assessment, batch operations, images, specializations, and view composition.
- 14 MCP resources with ArchiMate reference material, workflow guides, and a viewpoint recipe library.
- Every mutation routes through Archi's own CommandStack, so agent changes are undo-able exactly like a manual edit, with an optional human-owned approval gate.
- A layout and routing engine (ELK-based) with a layout-quality assessment tool, so an agent can detect and fix its own diagrams' defects.
- Optional TLS and bearer-token authentication; loopback-only bind by default.

See the [README](README.md) for the complete tool catalog and documentation.
