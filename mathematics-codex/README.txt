MATHEMATICS CODEX — PROFESSIONAL TREEVIEW EDITION

Open index.html after extracting the entire archive.
Works offline with HTML, CSS and JavaScript. Internet access is needed only for external references.

The home page presents expandable trees in the two-column pure/applied structure
of the supplied dark screenshot, with history and education as a third section.
Click a topic name to open its physical HTML page; click the arrow to toggle its
children. Search, expand/collapse all, expand to depth, branch toggles and saved
navigation state are available. Each article retains a left-hand tree navigation
panel and has a unique CSS file and JS file in assets/topics/. Shared scripts and
styles support common functionality, and unique scripts identify the specific
topic with its section, depth and previous/next navigation. No framework, build
server, account or backend is needed.

SOURCE AND SCOPE
The attached screenshot contains just 205 × 2,048 pixels. The original image is
too compressed to read reliably. This edition uses the user's preexisting
Mathematics Codex archive (4,009 topic pages), which was built from the
KimHutcheson/CoveringDesigns knowledgebase. It preserves all 4,009 manifest
records and their hierarchy; it is not a verified transcription of the image.
785 entries are articles, 323 topic overviews, 24 research notes and
2,877 concise reference entries, as classified in the original manifest.
The reference entries are not complete original articles. Repeated topic names
in distinct branches retain distinct filenames and files. There are 473 branches,
nine levels of depth and 3,071 distinct normalized labels.

DEPLOYMENT
This is a static site. Publish the directory containing index.html and its assets.
For a GitHub Pages project, keep all existing relative paths intact. Publishing
a different branch may change the Pages source for the entire repository.
The generated asset pairs can be recreated by running generate_topic_assets.py.
