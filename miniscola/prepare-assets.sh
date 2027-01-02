#!/bin/sh
# Copy worksheet PDFs from the original French site into the publish assets folder.
set -eu
ROOT="$(CDPATH= cd -- "$(dirname "$0")" && pwd)"
SRC="$ROOT/../petits-pas-maternelle"
DEST="$ROOT/__cursor/assets"
mkdir -p "$DEST"
rm -rf "$DEST/pdfs"
cp -a "$SRC/pdfs" "$DEST/pdfs"
for f in carnet-GS-eco.pdf carnet-GS.pdf carnet-GS-reponses.pdf carnet-langage-gs-corrige.pdf carnet-langage-gs-eco.pdf carnet-langage-gs.pdf carnet-MS-eco.pdf carnet-MS.pdf carnet-MS-reponses.pdf carnet-PS-eco.pdf carnet-PS.pdf carnet-PS-reponses.pdf histoire.pdf noisette-et-plume.pdf quartier.pdf; do
  cp -a "$SRC/$f" "$DEST/$f"
done
echo "Assets ready in $DEST"
