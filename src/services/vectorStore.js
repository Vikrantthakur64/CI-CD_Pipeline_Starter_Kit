
  const { IndexFlatL2 } = require('faiss-node');
  const fs = require('fs').promises;
  const path = require('path');

  class VectorStore {
    constructor() {
      this.dimension = 1536;
      this.indexPath = path.join(__dirname, '../data/vector.index');
      this.metadataPath = path.join(__dirname, '../data/metadata.json');
      this.index = new IndexFlatL2(this.dimension);
      this.metadata = [];
      this.init();
    }

    async init() {
      await fs.mkdir(path.dirname(this.indexPath), { recursive: true });
    }

    async add(embeddings, metadata) {
      this.index.add(embeddings);
      this.metadata.push(...metadata);
      await this.save();
    }

    async search(queryEmbedding, k = 5) {
      const res = this.index.search(queryEmbedding, k);
      return res.labels.map((label, i) => ({
        content: this.metadata[label]?.content || '',
        score: 1 - (res.distances[i] / 2),
        metadata: this.metadata[label]
      })).filter(d => d.content);
    }

    async save() {
      await fs.writeFile(this.indexPath, Buffer.from(this.index.save()));
      await fs.writeFile(this.metadataPath, JSON.stringify(this.metadata));
    }

    async clear() {
      this.index = new IndexFlatL2(this.dimension);
      this.metadata = [];
      await this.save();
    }
  }

  module.exports = new VectorStore();
  