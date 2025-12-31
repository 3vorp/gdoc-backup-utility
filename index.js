#!/usr/bin/env node
const { existsSync } = require("node:fs");
const { writeFile, mkdir } = require("node:fs/promises");
const { join, resolve } = require("node:path");

const documents = require("./config.json");

function getDate() {
	const date = new Date();
	return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

/**
 * Download a timestamped document to a given location
 * @author Evorp
 * @param {typeof documents[number]} document
 * @returns {Promise<void>} result
 */
async function downloadDocument({ id, name, path, format, type }) {
	const res = await fetch(`https://docs.google.com/${type}/export?format=${format}&id=${id}`);
	// read as binary
	const contents = await res.arrayBuffer();

	if (!existsSync(path)) await mkdir(path, { recursive: true });
	const fullPath = resolve(join(path, `${getDate()}-${name}.${format}`));
	await writeFile(fullPath, Buffer.from(contents));

	console.log(`[INFO] Written ${type} "${name}" to ${fullPath}!`);
}

// run in parallel
Promise.all(documents.map((d) => downloadDocument(d))).then(() => process.exit(0));
