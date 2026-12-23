#!/bin/zsh
# Copies the newest downloaded resume PDFs into the site's public folder.
# Source: ~/Downloads/Virat Gupta Resume AI:ML.pdf  and  ~/Downloads/Virat Gupta Resume SDE.pdf
#         (repeat downloads such as "... SDE (1).pdf" are fine: the newest one wins)
# Usage:  ./scripts/update-resumes.sh
set -e
cd "$(dirname "$0")/.."
aiml=(~/Downloads/"Virat Gupta Resume AI"*ML*.pdf(N.om))
sde=(~/Downloads/"Virat Gupta Resume SDE"*.pdf(N.om))
[[ -n "$aiml[1]" ]] || { echo "No 'Virat Gupta Resume AI:ML.pdf' in Downloads"; exit 1; }
[[ -n "$sde[1]" ]]  || { echo "No 'Virat Gupta Resume SDE.pdf' in Downloads"; exit 1; }
cp "$aiml[1]" public/Virat-Gupta-Resume-AI-ML.pdf
cp "$sde[1]"  public/Virat-Gupta-Resume-SDE.pdf
cp "$sde[1]"  public/Virat-Gupta-Resume.pdf      # the old generic link keeps working
echo "AI/ML from: $aiml[1]"
echo "SDE from:   $sde[1]"
echo; echo "Next: git add public && git commit -m 'Update resumes' && git push origin main"
