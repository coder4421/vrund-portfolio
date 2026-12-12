#!/usr/bin/env bash
set -e
reports=${REPORTS:-reports}
mkdir -p "$reports"
for route in home artifact healthcare-ai-ethics; do
  path="$route/"
  if [[ "$route" == home ]]; then path=""; fi
  for profile in mobile desktop; do
    preset=()
    if [[ "$profile" == desktop ]]; then preset=(--preset=desktop); fi
    for run in 1 2 3; do
      for version in before after; do
        port=8774
        if [[ "$version" == after ]]; then port=8775; fi
        "$NODE_PATH/.bin/lighthouse" "http://127.0.0.1:$port/vrund-portfolio/$path" "${preset[@]}" \
          --quiet --chrome-flags="--headless --disable-gpu" --output=json \
          --output-path="$reports/lh-$version-$route-$profile-$run.json"
      done
    done
  done
done
