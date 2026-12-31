#!/usr/bin/env bash
# Generate sitemap.xml and robots.txt for SEO/AI crawlers.
# Usage: ./scripts/generate-sitemap.sh <BASE_URL>
# Example: ./scripts/generate-sitemap.sh https://owner.github.io/mermzen/

set -e
BASE_URL="${1%/}"
if [ -z "$BASE_URL" ]; then
  echo "Usage: $0 <BASE_URL>" >&2
  exit 1
fi

SITEMAP="sitemap.xml"
ROBOTS="robots.txt"

# Collect URLs: index.html -> base, other .html -> base/path
urls=()
dates=()
# 文章取页面声明的更新日期，其余页面取最后一次提交日期
last_modified() {
  local d
  d="$(sed -n 's/.*"dateModified": *"\([0-9-]*\)".*/\1/p' "$1" | head -1)"
  [ -n "$d" ] || d="$(git log -1 --format=%cs -- "$1" 2>/dev/null || true)"
  echo "$d"
}
while IFS= read -r -d '' f; do
  case "$f" in
    ./blog/_template-*.html) continue ;;
    # noindex 页面，以及 canonical 指向 blog/en/ 的旧速查表
    ./embed.html|./blog/cheat-sheet.html) continue ;;
    ./blog/*/posts/*) continue ;;
  esac
  dates+=("$(last_modified "$f")")
  # public/ 下的文件部署在站点根目录
  case "$f" in ./public/*) f="./${f#./public/}" ;; esac
  if [ "$f" = "./index.html" ]; then
    urls+=("$BASE_URL/")
  elif [ "$(basename "$f")" = "index.html" ]; then
    d="$(dirname "$f")"
    urls+=("$BASE_URL/${d#./}/")
  else
    urls+=("$BASE_URL/${f#./}")
  fi
done < <(find . -maxdepth 4 -name "*.html" \
  -not -path "./node_modules/*" \
  -not -path "./dist/*" \
  -not -path "./test-results/*" \
  -not -path "./dogfood-output/*" \
  -not -path "./.playwright-mcp/*" \
  -not -path "./blog-csdn/*" \
  -print0 | sort -z)

# Write sitemap.xml
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  for i in "${!urls[@]}"; do
    lastmod=""
    [ -z "${dates[$i]}" ] || lastmod="<lastmod>${dates[$i]}</lastmod>"
    echo "  <url><loc>${urls[$i]}</loc>${lastmod}</url>"
  done
  echo '</urlset>'
} > "$SITEMAP"

# Write robots.txt
{
  echo "User-agent: *"
  echo "Allow: /"
  echo ""
  echo "Sitemap: ${BASE_URL}/sitemap.xml"
} > "$ROBOTS"

echo "Generated $SITEMAP ($(( ${#urls[@]} )) URLs) and $ROBOTS with base $BASE_URL"
