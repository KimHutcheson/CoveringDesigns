# Knowledgebase navigation data

The homepage uses the existing MERLIN theme. Each domain file pushes an object into the global KNOWLEDGEBASE array. A node contains a name and an array of children. Optional fields are desc, wiki, url and id. An article URL is included only when an actual publication exists; without a URL an empty children array opens page_underway.html with the corresponding subject identifier.

Add further children to any node. There is no configured nesting limit; indexing, rendering and search use iterative worklists instead of depth limited recursive calls. Identifiers are generated if absent; explicit identifiers preserve stable links when rearranging nodes. Browser resources impose practical size limits, so the domain files may be divided further as the index grows.

The old root Lottery Science chapter is preserved as lottery-science.html. Existing MERLIN, Lottery Coverage Theory, Lottery Science book and calculus research pages remain unchanged.

The principal lottery navigation path is Combinatorics > Combinatorial Design > Lottery Mathematics > MERLIN Help and Documentation.
