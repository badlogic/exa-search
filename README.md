# Exa Search Tools

Token-efficient search tools for agents using the Exa API. Exa is a search engine optimized for AI, providing high-quality, structured results.

## Setup

Set your Exa API key:
```bash
export EXA_API_KEY="your-api-key-here"
```

Get your API key from: https://exa.ai

## How to Invoke These Tools

**CRITICAL FOR AGENTS**: These are executable scripts in your PATH. When invoking via the Bash tool:

✓ CORRECT:
```bash
exa-search.js "quantum computing"
exa-contents.js url1 url2 url3
```

✗ INCORRECT:
```bash
node exa-search.js           # Don't use 'node' prefix
./exa-search.js              # Don't use './' prefix
```

## Search

```bash
exa-search.js "your query"
exa-search.js "your query" --num 5
exa-search.js "your query" --type neural
exa-search.js "your query" --category research-paper
```

Search the web using Exa's AI-powered search. Returns URLs, titles, and snippets.

**Options:**
- `--num N`: Number of results (default: 10, max: 10)
- `--type [neural|keyword]`: Search type (default: auto)
- `--category [company|research-paper|news|pdf|etc]`: Filter by content type
- `--date-after YYYY-MM-DD`: Only results after this date
- `--date-before YYYY-MM-DD`: Only results before this date

**Token Efficiency**: Returns only essential metadata (URL, title, snippet). Use `exa-contents.js` to fetch full content only for relevant results.

## Get Contents

```bash
exa-contents.js https://example.com
exa-contents.js url1 url2 url3
exa-contents.js https://example.com --text
exa-contents.js https://example.com --highlights "key terms to find"
```

Fetch full content from URLs. Supports multiple URLs in one call for efficiency.

**Options:**
- `--text`: Get clean text content (default: returns both text and HTML)
- `--highlights "query"`: Return relevant highlighted excerpts instead of full content (most token-efficient)

**Token Efficiency Tip**: Use `--highlights` when you only need relevant excerpts, not entire pages.

## Find Similar

```bash
exa-similar.js https://example.com
exa-similar.js https://example.com --num 5
```

Find pages similar to a given URL. Useful for discovering related content or competitors.

**Options:**
- `--num N`: Number of results (default: 10, max: 10)
- `--category [company|research-paper|news|pdf|etc]`: Filter by content type

## Token Efficiency Best Practices

1. **Search first, fetch later**: Use `exa-search.js` to get URLs, then only fetch content for relevant results
2. **Use highlights**: When you need specific information, use `--highlights` instead of fetching full content
3. **Batch content fetching**: Pass multiple URLs to `exa-contents.js` in one call
4. **Limit results**: Use `--num` to control how many results you get
5. **Filter smartly**: Use `--category` and date filters to get only relevant results

## Example Workflow

```bash
# 1. Search for relevant pages (token-light)
exa-search.js "quantum computing applications" --num 5

# 2. Get highlighted excerpts for specific info (token-efficient)
exa-contents.js https://url1.com https://url2.com --highlights "practical applications"

# 3. Only if needed, fetch full content
exa-contents.js https://most-relevant-url.com --text
```
