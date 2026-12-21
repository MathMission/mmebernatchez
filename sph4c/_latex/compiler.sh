#!/bin/bash
f=$1; b=$(basename $f .tex); cd "$(dirname "$0")"; D=./out; mkdir -p $D
for v in e t; do
  if [ $v = t ]; then src="\def\ENSEIGNANT{}\input{$f}"; else src="\input{$f}"; fi
  for i in 1 2; do xelatex -interaction=nonstopmode -halt-on-error -output-directory=$D -jobname=${b}_$v "$src" >/dev/null 2>&1 || { grep -A6 '^!' $D/${b}_$v.log | head -20; exit 1; }; done
  echo "$v: pages $(pdfinfo $D/${b}_$v.pdf | grep Pages | awk '{print $2}') overfull $(grep -c 'Overfull \\hbox' $D/${b}_$v.log)"
done
