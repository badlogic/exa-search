#!/usr/bin/env node

import Exa from "exa-js";

const args = process.argv.slice(2);

if (args.length === 0 || args[0] === "--help") {
	console.log("Usage: exa-search.js <query> [options]");
	console.log("\nOptions:");
	console.log("  --num N                  Number of results (default: 10, max: 10)");
	console.log("  --type [neural|keyword]  Search type (default: auto)");
	console.log("  --category TYPE          Filter by category (company, research-paper, news, pdf, etc.)");
	console.log("  --date-after YYYY-MM-DD  Only results after this date");
	console.log("  --date-before YYYY-MM-DD Only results before this date");
	console.log("\nExamples:");
	console.log('  exa-search.js "quantum computing"');
	console.log('  exa-search.js "AI research" --num 5 --category research-paper');
	console.log('  exa-search.js "recent news" --date-after 2024-01-01');
	process.exit(0);
}

const apiKey = process.env.EXA_API_KEY;
if (!apiKey) {
	console.error("Error: EXA_API_KEY environment variable not set");
	console.error("Get your API key from: https://exa.ai");
	process.exit(1);
}

// Parse arguments
let query = "";
const options = {
	numResults: 10,
};

for (let i = 0; i < args.length; i++) {
	const arg = args[i];
	
	if (arg === "--num") {
		options.numResults = Math.min(10, parseInt(args[++i]) || 10);
	} else if (arg === "--type") {
		options.type = args[++i];
	} else if (arg === "--category") {
		options.category = args[++i];
	} else if (arg === "--date-after") {
		options.startPublishedDate = args[++i];
	} else if (arg === "--date-before") {
		options.endPublishedDate = args[++i];
	} else if (!arg.startsWith("--")) {
		query += (query ? " " : "") + arg;
	}
}

if (!query) {
	console.error("Error: No query provided");
	process.exit(1);
}

try {
	const exa = new Exa(apiKey);
	const results = await exa.search(query, options);
	
	if (!results.results || results.results.length === 0) {
		console.log("No results found");
		process.exit(0);
	}
	
	// Token-efficient output: only essential info
	console.log(`Found ${results.results.length} results:\n`);
	
	results.results.forEach((result, i) => {
		console.log(`${i + 1}. ${result.title}`);
		console.log(`   URL: ${result.url}`);
		if (result.publishedDate) {
			console.log(`   Published: ${result.publishedDate}`);
		}
		if (result.author) {
			console.log(`   Author: ${result.author}`);
		}
		if (result.score) {
			console.log(`   Relevance: ${result.score.toFixed(3)}`);
		}
		console.log();
	});
	
	console.log("💡 Tip: Use exa-contents.js with these URLs to fetch full content");
	
} catch (error) {
	console.error("Error:", error.message);
	process.exit(1);
}
