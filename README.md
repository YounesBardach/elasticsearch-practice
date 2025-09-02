<p align="center">
  <img src="https://i.postimg.cc/nr27KTFD/Enrich-Elastic-Search-Elastic-Logo.webp" alt="Elasticsearch Practice Banner" width="900" />
</p>

<div align="center">

## Elasticsearch Practice Project (Node.js + Elasticsearch Client)

A simple demonstration of Elasticsearch operations using the Node.js client.

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Elasticsearch](https://img.shields.io/badge/Elasticsearch-8.x-005571?logo=elasticsearch&logoColor=white)](https://www.elastic.co/elasticsearch/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

</div>

---

## Table of Contents

- [About](#about)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Elasticsearch Operations](#elasticsearch-operations)
- [Kibana Console Equivalents](#kibana-console-equivalents)

---

## About

This project is a simple guide to using Elasticsearch with Node.js. It shows you how to perform common tasks, like creating and deleting indexes, adding and searching for documents, and analyzing data.

## Prerequisites

- **Node.js**: Version 18 or higher
- **Elasticsearch**: Version 8.x running locally or remotely
- **npm**: Package manager for Node.js dependencies

## Quick Start

```bash
# 1) Clone the repository
git clone the repo
cd elasticsearch-practice

# 2) Install dependencies
npm install

# 3) Set up environment variables
cp env.example .env
# Edit .env with your Elasticsearch configuration

# 4) Run the demo
npm start
```

## Elasticsearch Operations

### 1. Index Management

The demo covers complete index lifecycle management:

- **Index Existence Check**: Verify if an index exists before operations
- **Index Creation**: Create indices with custom mappings and settings
- **Index Refresh**: Ensure documents are searchable immediately
- **Index Cleanup**: Remove indices after demonstration

### 2. Document Operations

- **Bulk Indexing**: Efficiently index multiple documents
- **Document Structure**: Sample documents with various field types
- **Field Types**: Text, keyword, date, and array field examples

### 3. Search Operations

- **Simple Match**: Basic text search functionality
- **Multi-field Search**: Search across title and content fields
- **Boolean Queries**: Complex queries with must/filter combinations
- **Range Queries**: Date-based filtering examples
- **Result Highlighting**: Enhanced search result display

### 4. Aggregations

- **Terms Aggregation**: Categorical data grouping
- **Date Histogram**: Time-based data analysis
- **Statistical Analysis**: Document counting and distribution

## Kibana Console Equivalents

Every Elasticsearch operation in the code includes Kibana Console equivalent commands
as comments, making it easy to:

- **Test Queries**: Copy-paste commands directly into Kibana Console
- **Learn Syntax**: Understand the relationship between client code and REST API
- **Debug Issues**: Verify operations independently of the Node.js client
- **Build Queries**: Use as templates for building custom queries

### Example: Index Creation

```javascript
// Kibana Console equivalent:
// PUT demo_documents
// {
//   "mappings": {
//     "properties": {
//       "title": { "type": "text", "analyzer": "standard" },
//       "content": { "type": "text", "analyzer": "standard" },
//       "category": { "type": "keyword" },
//       "tags": { "type": "keyword" },
//       "created_at": { "type": "date" }
//     }
//   },
//   "settings": {
//     "number_of_shards": 1,
//     "number_of_replicas": 0
//   }
// }
```
