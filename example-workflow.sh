#!/bin/bash

# Example workflow demonstrating token-efficient search

echo "=== Token-Efficient Exa Search Workflow ==="
echo ""
echo "Step 1: Search for relevant pages (token-light)"
echo "Command: exa-search.js 'quantum computing applications' --num 3"
echo ""

exa-search.js "quantum computing applications" --num 3

echo ""
echo "---"
echo ""
echo "Step 2: Get highlighted excerpts for specific info (most efficient)"
echo "Command: exa-contents.js <url> --highlights 'practical applications'"
echo ""
echo "(You would now copy a URL from above and run:)"
echo "  exa-contents.js https://example.com --highlights 'practical applications'"
echo ""
echo "Step 3: Only if needed, fetch full text content"
echo "Command: exa-contents.js <url> --text"
echo ""
echo "(For full content of the most relevant result)"
echo ""
echo "=== End of Example ==="
