#!/usr/bin/env node

import Exa from "exa-js";

const args = process.argv.slice(2);

if (args.length === 0 || args[0] === "--help") {
	console.log("Usage: exa-contents.js <url1> [url2] [url3] [...] [options]");
	console.log("\nOptions:");
	console.log("  --text                Get only clean text (default: returns text and HTML)");
	console.log('  --highlights "query"  Get highlighted excerpts matching query (most token-efficient)');
	console.log("\nExamples:");
	console.log("  exa-contents.js https://example.com");
	console.log("  exa-contents.js url1 url2 url3");
	console.log('  exa-contents.js https://example.com --highlights "key terms"');
	console.log("  exa-contents.js https://example.com --text");
	process.exit(0);
}

const apiKey = process.env.EXA_API_KEY;
if (!apiKey) {
	console.error("Error: EXA_API_KEY environment variable not set");
	console.error("Get your API key from: https://exa.ai");
	process.exit(1);
}

// Parse arguments
const urls = [];
const options = {
	text: true,
};

for (let i = 0; i < args.length; i++) {
	const arg = args[i];
	
	if (arg === "--text") {
		options.text = { maxCharacters: 10000 };
		delete options.highlights;
	} else if (arg === "--highlights") {
		const query = args[++i];
		options.highlights = {
			query: query,
			numSentences: 3,
		};
		delete options.text;
	} else if (arg.startsWith("http://") || arg.startsWith("https://")) {
		urls.push(arg);
	} else if (!arg.startsWith("--")) {
		console.error(`Warning: Ignoring invalid URL: ${arg}`);
	}
}

if (urls.length === 0) {
	console.error("Error: No URLs provided");
	process.exit(1);
}

try {
	const exa = new Exa(apiKey);
	const results = await exa.getContents(urls, options);
	
	if (!results.results || results.results.length === 0) {
		console.log("No content retrieved");
		process.exit(0);
	}
	
	// Token-efficient output
	results.results.forEach((result, i) => {
		console.log(`\n${"=".repeat(80)}`);
		console.log(`[${i + 1}/${results.results.length}] ${result.title}`);
		console.log(`URL: ${result.url}`);
		
		if (result.author) console.log(`Author: ${result.author}`);
		if (result.publishedDate) console.log(`Published: ${result.publishedDate}`);
		
		console.log(`${"=".repeat(80)}\n`);
		
		if (result.highlights && result.highlights.length > 0) {
			console.log("HIGHLIGHTS:");
			result.highlights.forEach((highlight, j) => {
				console.log(`  ${j + 1}. ${highlight}`);
			});
		} else if (result.text) {
			console.log(result.text);
		} else {
			console.log("(No content available)");
		}
	});
	
	console.log(`\n${"=".repeat(80)}`);
	console.log(`Retrieved content from ${results.results.length} URL(s)`);
	
} catch (error) {
	console.error("Error:", error.message);
	process.exit(1);
}
