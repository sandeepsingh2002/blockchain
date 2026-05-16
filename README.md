# Commodity Ledger Chain — Blockchain Simulation Backend

A lightweight **enterprise-style blockchain simulation** built with Node.js and Express. This project mimics the look and feel of a distributed commodity-tracking ledger (similar to Hyperledger-style networks) while persisting data locally as JSON.

> **Important:** This is **not** a real decentralized blockchain. It is a simulation backend designed for demos, integrations, and learning—hashing payloads, linking blocks via `previousHash`, and exposing REST APIs that feel like a production ledger node.

---

## Project Overview

The primary backend of another system sends a **JSON object as a string**. This ledger node:

1. Receives the payload via REST API
2. Computes a **SHA256** hash (with network salt)
3. Creates a blockchain-style transaction record
4. Links it to the previous block via `previousHash`
5. Persists the record to `blockchain/blockchain.json`
6. Returns the saved transaction and prints enterprise-grade terminal logs

---

## Architecture

```
project/
├── blockchain/
│   ├── Blockchain.js      # Chain logic: add tx, validate
│   ├── Ledger.js          # JSON file persistence
│   ├── blockchain.json    # Transaction ledger storage
│   └── entities.json      # Simulated network nodes
├── routes/
│   └── ledgerRoutes.js    # API route definitions
├── controllers/
│   └── ledgerController.js
├── middleware/
│   └── logger.js          # Request logging
├── services/
│   └── hashService.js     # SHA256 + salt
├── utils/
│   └── terminalUI.js      # Colored startup/tx logs
├── server.js              # Express app entry
└── package.json
```

| Layer        | Responsibility                                      |
|-------------|------------------------------------------------------|
| `server.js` | Boot network, middleware, listen on port 8002       |
| `Blockchain`| Transactions, validation, entity access             |
| `Ledger`    | Read/write `blockchain.json` and `entities.json`  |
| `hashService` | SHA256 with salt `NIKHIL_BLOCKCHAIN_NETWORK`    |
| `terminalUI`  | Chalk-colored Hyperledger-style console output  |

---

## Simulated Network Entities

Five enterprise nodes are initialized on startup:

| Entity            | Role        |
|-------------------|-------------|
| Producer Node     | Producer    |
| Processor Node    | Processor   |
| Warehouse Node    | Warehouse   |
| Distributor Node  | Distributor |
| Retailer Node     | Retailer    |

Each entity has: `id`, `name`, `role`, `nodeStatus`, `peerId`, `lastActive`, `networkAddress`.

---

## Setup

```bash
npm init -y
npm install express crypto-js fs-extra uuid cors chalk
```

Or from this project directory:

```bash
npm install
npm start
```

Server runs on **http://localhost:8002**.

---

## APIs

### 1. `GET /`

Network status.

**Response:**

```json
{
  "status": "Blockchain Network Active",
  "network": "Commodity Ledger Chain",
  "activeNodes": 5
}
```

---

### 2. `POST /api/ledger/store`

Store a new ledger transaction.

**Body:**

```json
{
  "entity": "Processor",
  "payload": "{\"commodityId\":\"WHEAT-001\",\"quantity\":500}"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Transaction added to ledger",
  "transaction": {
    "transactionId": "...",
    "timestamp": "...",
    "entity": "Processor",
    "originalPayload": "...",
    "hash": "...",
    "previousHash": "...",
    "blockNumber": 1,
    "networkValidated": true
  }
}
```

---

### 3. `GET /api/ledger/all`

Returns all persisted ledger records.

---

### 4. `GET /api/ledger/network`

Returns all simulated network entities.

---

### 5. `GET /api/ledger/validate`

Validates chain integrity (hash + `previousHash` linkage).

**Response:**

```json
{
  "valid": true
}
```

---

## Hashing Process

1. Upstream system sends `payload` as a **string** (JSON serialized).
2. Backend concatenates: `payload + "NIKHIL_BLOCKCHAIN_NETWORK"`.
3. **SHA256** (via `crypto-js`) produces the block `hash`.
4. `previousHash` is taken from the last block (or 64 zeros for genesis).

---

## Chain Validation

`GET /api/ledger/validate` checks:

- Each block’s `hash` matches recomputed SHA256 of `originalPayload`
- Each `previousHash` matches the prior block’s `hash`
- `blockNumber` increments correctly

---

## Local Storage

| File                         | Purpose                    |
|-----------------------------|----------------------------|
| `blockchain/blockchain.json`| All transactions (blocks)  |
| `blockchain/entities.json`  | Network node definitions   |

Files are auto-created if missing. Data survives server restarts.

---

## Example: Store a Transaction

```bash
curl -X POST http://localhost:8002/api/ledger/store \
  -H "Content-Type: application/json" \
  -d "{\"entity\":\"Processor\",\"payload\":\"{\\\"batch\\\":\\\"B-100\\\",\\\"weight\\\":1200}\"}"
```

---

## Future Improvements

- Multi-node replication simulation (sync between JSON “peers”)
- WebSocket live block notifications
- Role-based API authentication per entity
- Merkle tree summaries for batch validation
- Export ledger to CSV/PDF for audit trails
- Docker Compose multi-container “network” demo
- Integration with real Hyperledger Fabric or IPFS for hybrid demos

---

## License

ISC
