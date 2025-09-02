import { Client } from "@elastic/elasticsearch";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

// Load environment variables from .env
dotenv.config();

const __filename = fileURLToPath(import.meta.url);

// Elasticsearch configuration
const config = {
  node: process.env.ES_NODE,
  auth: {
    apiKey: process.env.ES_API_KEY,
  },
};

// Initialize Elasticsearch client
const client = new Client(config);

// Sample data for demonstration
const sampleDocuments = [
  {
    id: 1,
    title: "Introduction to Elasticsearch",
    content: "Elasticsearch is a distributed search and analytics engine.",
    category: "technology",
    tags: ["search", "analytics", "distributed"],
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    title: "JavaScript Best Practices",
    content: "Learn modern JavaScript patterns and best practices.",
    category: "programming",
    tags: ["javascript", "best-practices", "patterns"],
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Data Analysis with Elasticsearch",
    content:
      "How to perform complex data analysis using Elasticsearch aggregations.",
    category: "data-science",
    tags: ["data-analysis", "aggregations", "elasticsearch"],
    created_at: new Date().toISOString(),
  },
];

// Index name for our documents
const INDEX_NAME = "demo_documents";

async function main() {
  try {
    console.log("🚀 Starting Elasticsearch demo...\n");

    // 1. Check if index exists and create if it doesn't
    await createIndexIfNotExists();

    // 2. Index sample documents
    await indexDocuments();

    // 3. Perform various search queries
    await performSearches();

    // 4. Demonstrate aggregations
    await demonstrateAggregations();

    await cleanup();
  } catch (error) {
    console.error("❌ Error:", error.message);
    if (error.meta) {
      console.error("Elasticsearch error details:", error.meta);
    }
  }
}

async function createIndexIfNotExists() {
  console.log("📋 Step 1: Creating index if it doesn't exist...");

  // Kibana Console equivalent:
  // HEAD demo_documents
  const indexExists = await client.indices.exists({
    index: INDEX_NAME,
  });

  if (!indexExists) {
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
    await client.indices.create({
      index: INDEX_NAME,
      body: {
        mappings: {
          properties: {
            title: { type: "text", analyzer: "standard" },
            content: { type: "text", analyzer: "standard" },
            category: { type: "keyword" },
            tags: { type: "keyword" },
            created_at: { type: "date" },
          },
        },
        settings: {
          number_of_shards: 1,
          number_of_replicas: 0,
        },
      },
    });
    console.log(`✅ Index '${INDEX_NAME}' created successfully`);
  } else {
    console.log(`✅ Index '${INDEX_NAME}' already exists`);
  }
}

async function indexDocuments() {
  console.log("\n📝 Step 2: Indexing sample documents...");

  // Kibana Console equivalent:
  // POST _bulk
  // {"index":{"_index":"demo_documents","_id":1}}
  // {"id":1,"title":"Introduction to Elasticsearch","content":"Elasticsearch is a distributed search and analytics engine.","category":"technology","tags":["search","analytics","distributed"],"created_at":"2024-01-01T00:00:00.000Z"}
  // {"index":{"_index":"demo_documents","_id":2}}
  // {"id":2,"title":"JavaScript Best Practices","content":"Learn modern JavaScript patterns and best practices.","category":"programming","tags":["javascript","best-practices","patterns"],"created_at":"2024-01-01T00:00:00.000Z"}
  // {"index":{"_index":"demo_documents","_id":3}}
  // {"id":3,"title":"Data Analysis with Elasticsearch","content":"How to perform complex data analysis using Elasticsearch aggregations.","category":"data-science","tags":["data-analysis","aggregations","elasticsearch"],"created_at":"2024-01-01T00:00:00.000Z"}

  // Bulk index the documents
  const operations = sampleDocuments.flatMap((doc) => [
    { index: { _index: INDEX_NAME, _id: doc.id } },
    doc,
  ]);

  const result = await client.bulk({ body: operations });

  if (result.errors) {
    console.log(
      "⚠️ Some documents failed to index:",
      result.items.filter((item) => item.index.error)
    );
  }

  console.log(`✅ Indexed ${sampleDocuments.length} documents`);

  // Kibana Console equivalent:
  // POST demo_documents/_refresh
  await client.indices.refresh({ index: INDEX_NAME });
  console.log("🔄 Index refreshed");
}

async function performSearches() {
  console.log("\n🔍 Step 3: Performing various search queries...");

  // 1. Simple text search
  console.log("\n--- Simple Text Search ---");
  // Kibana Console equivalent:
  // GET demo_documents/_search
  // {
  //   "query": {
  //     "match": {
  //       "content": "elasticsearch"
  //     }
  //   }
  // }
  const simpleSearch = await client.search({
    index: INDEX_NAME,
    body: {
      query: {
        match: {
          content: "elasticsearch",
        },
      },
    },
  });
  console.log(
    `Found ${simpleSearch.hits.total.value} documents matching 'elasticsearch'`
  );

  // 2. Multi-field search
  console.log("\n--- Multi-field Search ---");
  // Kibana Console equivalent:
  // GET demo_documents/_search
  // {
  //   "query": {
  //     "multi_match": {
  //       "query": "javascript",
  //       "fields": ["title", "content"]
  //     }
  //   }
  // }
  const multiFieldSearch = await client.search({
    index: INDEX_NAME,
    body: {
      query: {
        multi_match: {
          query: "javascript",
          fields: ["title", "content"],
        },
      },
    },
  });
  console.log(
    `Found ${multiFieldSearch.hits.total.value} documents matching 'javascript' in title or content`
  );

  // 3. Filtered search
  console.log("\n--- Filtered Search ---");
  // Kibana Console equivalent:
  // GET demo_documents/_search
  // {
  //   "query": {
  //     "bool": {
  //       "must": [
  //         { "match": { "content": "data" } }
  //       ],
  //       "filter": [
  //         { "term": { "category": "data-science" } }
  //       ]
  //     }
  //   }
  // }
  const filteredSearch = await client.search({
    index: INDEX_NAME,
    body: {
      query: {
        bool: {
          must: [{ match: { content: "data" } }],
          filter: [{ term: { category: "data-science" } }],
        },
      },
    },
  });
  console.log(
    `Found ${filteredSearch.hits.total.value} documents in 'data-science' category containing 'data'`
  );

  // 4. Range query
  console.log("\n--- Range Query (Last 24 hours) ---");
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  // Kibana Console equivalent:
  // GET demo_documents/_search
  // {
  //   "query": {
  //     "range": {
  //       "created_at": {
  //         "gte": "2024-01-01T00:00:00.000Z"
  //       }
  //     }
  //   }
  // }
  const rangeSearch = await client.search({
    index: INDEX_NAME,
    body: {
      query: {
        range: {
          created_at: {
            gte: yesterday.toISOString(),
          },
        },
      },
    },
  });
  console.log(
    `Found ${rangeSearch.hits.total.value} documents created in the last 24 hours`
  );

  // 5. Highlight search results
  console.log("\n--- Highlighted Search Results ---");
  // Kibana Console equivalent:
  // GET demo_documents/_search
  // {
  //   "query": {
  //     "match": {
  //       "content": "search"
  //     }
  //   },
  //   "highlight": {
  //     "fields": {
  //       "content": {}
  //     }
  //   }
  // }
  const highlightedSearch = await client.search({
    index: INDEX_NAME,
    body: {
      query: {
        match: {
          content: "search",
        },
      },
      highlight: {
        fields: {
          content: {},
        },
      },
    },
  });

  console.log("Highlighted results:");
  highlightedSearch.hits.hits.forEach((hit, index) => {
    console.log(
      `${index + 1}. ${hit.highlight?.content?.join("...") || "No highlights"}`
    );
  });
}

async function demonstrateAggregations() {
  console.log("\n📊 Step 4: Demonstrating aggregations...");

  // 1. Terms aggregation (count by category)
  console.log("\n--- Category Distribution ---");
  // Kibana Console equivalent:
  // GET demo_documents/_search
  // {
  //   "size": 0,
  //   "aggs": {
  //     "categories": {
  //       "terms": {
  //         "field": "category"
  //       }
  //     }
  //   }
  // }
  const categoryAgg = await client.search({
    index: INDEX_NAME,
    body: {
      size: 0,
      aggs: {
        categories: {
          terms: {
            field: "category",
          },
        },
      },
    },
  });

  console.log("Documents by category:");
  categoryAgg.aggregations.categories.buckets.forEach((bucket) => {
    console.log(`  ${bucket.key}: ${bucket.doc_count} documents`);
  });

  // 2. Tags aggregation
  console.log("\n--- Popular Tags ---");
  // Kibana Console equivalent:
  // GET demo_documents/_search
  // {
  //   "size": 0,
  //   "aggs": {
  //     "tags": {
  //       "terms": {
  //         "field": "tags",
  //         "size": 10
  //       }
  //     }
  //   }
  // }
  const tagsAgg = await client.search({
    index: INDEX_NAME,
    body: {
      size: 0,
      aggs: {
        tags: {
          terms: {
            field: "tags",
            size: 10,
          },
        },
      },
    },
  });

  console.log("Most common tags:");
  tagsAgg.aggregations.tags.buckets.forEach((bucket) => {
    console.log(`  ${bucket.key}: ${bucket.doc_count} occurrences`);
  });

  // 3. Date histogram
  console.log("\n--- Documents Over Time ---");
  // Kibana Console equivalent:
  // GET demo_documents/_search
  // {
  //   "size": 0,
  //   "aggs": {
  //     "documents_over_time": {
  //       "date_histogram": {
  //         "field": "created_at",
  //         "calendar_interval": "day"
  //       }
  //     }
  //   }
  // }
  const dateHistogram = await client.search({
    index: INDEX_NAME,
    body: {
      size: 0,
      aggs: {
        documents_over_time: {
          date_histogram: {
            field: "created_at",
            calendar_interval: "day",
          },
        },
      },
    },
  });

  console.log("Documents created by day:");
  dateHistogram.aggregations.documents_over_time.buckets.forEach((bucket) => {
    console.log(`  ${bucket.key_as_string}: ${bucket.doc_count} documents`);
  });
}

async function cleanup() {
  console.log("\n🧹 Step 5: Cleaning up...");
  // Kibana Console equivalent:
  // DELETE demo_documents
  await client.indices.delete({ index: INDEX_NAME });
  console.log(`✅ Index '${INDEX_NAME}' deleted`);
}

// Utility function to test connection
async function testConnection() {
  try {
    // Kibana Console equivalent:
    // GET /
    const info = await client.info();
    console.log("✅ Successfully connected to Elasticsearch");
    console.log(`   Version: ${info.version.number}`);
    console.log(`   Cluster: ${info.cluster_name}`);
    return true;
  } catch (error) {
    console.error("❌ Failed to connect to Elasticsearch:", error.message);
    return false;
  }
}

// Run the demo
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  // Run the demo
  testConnection().then((connected) => {
    if (connected) {
      main();
    } else {
      console.log(
        "\n💡 Make sure Elasticsearch is running and accessible at the configured endpoint."
      );
      console.log(
        "   You may need to update the node URL in the config object."
      );
    }
  });
}
