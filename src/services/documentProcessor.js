
  const pdf = require('pdf-parse');
  const mammoth = require('mammoth');
  const { embedQuery } = require('./openaiService');
  const vectorStore = require('./vectorStore');

  async function chunkText(text, size = 1000, overlap = 200) {
    const words = text.split(/\s+/);
    const chunks = [];
    for (let i = 0; i < words.length; i += size - overlap) {
      chunks.push(words.slice(i, i + size).join(' '));
    }
    return chunks;
  }

  async function indexDocument(file) {
    let text = '';

    if (file.mimetype === 'application/pdf') {
      text = (await pdf(file.buffer)).text;
    } else if (file.mimetype.includes('wordprocessingml')) {
      text = (await mammoth.extractRawText({ buffer: file.buffer })).value;
    } else {
      text = file.buffer.toString();
    }

    const chunks = await chunkText(text);
    const embeddings = await Promise.all(chunks.map(embedQuery));

    const metadata = chunks.map((c, i) => ({
      content: c,
      source: file.originalname,
      chunkIndex: i
    }));

    await vectorStore.add(embeddings, metadata);
    return { chunks: chunks.length, source: file.originalname };
  }

  module.exports = { indexDocument };
  