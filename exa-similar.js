#!/usr/bin/env node

import Exa from "exa-js";

const args = process.argv.slice(2);

if (args.length === 0 || args[0] === "--help") {
	console.log("Usage: exa-similar.js <url> [options]");
	console.log("\nOptions:");
	console.log("  --num N         Number of results (default: 10, max: 10)");
	console.log("  --category TYPE Filter by category (company, research-paper, news, pdf, etc.)");
	console.log("\nExamples:");
	console.log("  exa-similar.js https://example.com");
	console.log("  exa-similar.js https://example.com --num 5");
	console.log("  exa-similar.js https://example.com --category research-paper");
	process.exit(0);
}

const apiKey = process.env.EXA_API_KEY;
if (!apiKey) {
	console.error("Error: EXA_API_KEY environment variable not set");
	console.error("Get your API key from: https://exa.ai");
	process.exit(1);
}

// Parse arguments
let url = "";
const options = {
	numResults: 10,
};

for (let i = 0; i < args.length; i++) {
	const arg = args[i];
	
	if (arg === "--num") {
		options.numResults = Math.min(10, parseInt(args[++i]) || 10);
	} else if (arg === "--category") {
		options.category = args[++i];
	} else if ((arg.startsWith("http://") || arg.startsWith("https://")) && !url) {
		url = arg;
	} else if (!arg.startsWith("--")) {
		console.error(`Warning: Ignoring extra argument: ${arg}`);
	}
}

if (!url) {
	console.error("Error: No URL provided");
	process.exit(1);
}

try {
	const exa = new Exa(apiKey);
	const results = await exa.findSimilar(url, options);
	
	if (!results.results || results.results.length === 0) {
		console.log("No similar pages found");
		process.exit(0);
	}
	
	console.log(`Found ${results.results.length} similar pages:\n`);
	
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
			console.log(`   Similarity: ${result.score.toFixed(3)}`);
		}
		console.log();
	});
	
	console.log("💡 Tip: Use exa-contents.js with these URLs to fetch full content");
	
} catch (error) {
	console.error("Error:", error.message);
	process.exit(1);
}
