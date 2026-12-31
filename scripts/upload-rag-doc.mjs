#!/usr/bin/env node
/**
 * Upload one or more documents (PDF, TXT, MD, DOCX, etc.) into a persistent
 * Google Gemini File Search store for RAG grounding in /api/assistant.
 *
 * Usage:
 *   GEMINI_API_KEY=your_key node scripts/upload-rag-doc.mjs path/to/doc1.pdf path/to/doc2.md
 *
 * Optional:
 *   GEMINI_FILE_SEARCH_STORE_NAME=fileSearchStores/existing-store node scripts/upload-rag-doc.mjs doc.pdf
 *
 * After completion, copy the printed GEMINI_FILE_SEARCH_STORE_NAME into .env.local.
 */
import path from 'node:path';
import fs from 'node:fs';
import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY?.trim();
if (!apiKey) {
  console.error('Error: Set GEMINI_API_KEY in your environment before running this script.');
  process.exit(1);
}

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('Usage: node scripts/upload-rag-doc.mjs <file1> [file2 ...]');
  process.exit(1);
}

for (const filePath of files) {
  if (!fs.existsSync(filePath)) {
    console.error(`Error: File not found: ${filePath}`);
    process.exit(1);
  }
}

const ai = new GoogleGenAI({ apiKey });

async function main() {
  let storeName = process.env.GEMINI_FILE_SEARCH_STORE_NAME?.trim();

  if (!storeName) {
    console.log('Creating a new Gemini File Search store...');
    const store = await ai.fileSearchStores.create({
      config: {
        displayName: 'optimiq-website-knowledge-base',
        embeddingModel: 'models/gemini-embedding-2',
      },
    });
    storeName = store.name;
    console.log(`Created store: ${storeName}`);
  } else {
    console.log(`Using existing store: ${storeName}`);
  }

const MIME_BY_EXT = {
  '.md': 'text/markdown',
  '.markdown': 'text/markdown',
  '.txt': 'text/plain',
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.doc': 'application/msword',
  '.json': 'application/json',
  '.csv': 'text/csv',
  '.html': 'text/html',
};

  for (const filePath of files) {
    const displayName = path.basename(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const mimeType = MIME_BY_EXT[ext];
    console.log(`Uploading & indexing "${displayName}"${mimeType ? ` (${mimeType})` : ''}...`);
    let operation = await ai.fileSearchStores.uploadToFileSearchStore({
      file: filePath,
      fileSearchStoreName: storeName,
      config: mimeType ? { displayName, mimeType } : { displayName },
    });

    while (!operation.done) {
      await new Promise((resolve) => setTimeout(resolve, 4000));
      operation = await ai.operations.get({ operation });
    }
    console.log(`Indexed: ${displayName}`);
  }

  console.log('\nAdd this line to your .env.local (and production env vars):');
  console.log(`GEMINI_FILE_SEARCH_STORE_NAME=${storeName}`);
}

main().catch((err) => {
  console.error('RAG upload failed:', err);
  process.exit(1);
});
