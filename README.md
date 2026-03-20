# Warehouse Slot Allocator

##  Overview
This project is a backend system that automatically allocates warehouse slots to products using an aisle–rack–shelf structure.

---

##  Setup Instructions

1. Install dependencies:
   npm install

2. Start server:
   node app.js

Server runs at:
http://localhost:3000

---

##  API Endpoints

### 1️ Setup Warehouse
Creates slots based on aisles, racks, shelves.

POST /api/setup

Payload:
{
  "aisles": 2,
  "racks": 2,
  "shelves": 2
}

---

### 2️ Add Product

POST /api/product

Payload:
{
  "name": "Item A",
  "sku": "A001",
  "size": "M",
  "weight": 10
}

---

### 3️ Allocate Product

POST /api/allocate

Payload:
{
  "productId": 1
}

Response:
{
  "id": 1,
  "productId": 1,
  "slotId": 3
}

---

### 4️ Deallocate Product

POST /api/deallocate

Payload:
{
  "productId": 1
}

---

### 5️ Get Allocation History (Optional)

GET /api/allocations

---

##  Allocation Logic

- Warehouse slots are generated using:
  Aisle → Rack → Shelf

- Allocation Strategy:
  First available free slot (FIFO approach)

- Deallocation:
  Frees the occupied slot for reuse

---

##  Tech Stack

- Node.js
- Express.js
- MySQL
- Sequelize ORM

---

##  Features

- Dynamic warehouse configuration
- Automatic slot allocation
- Deallocation support
- Clean REST APIs

---

##  Future Improvements

- Weight-based slot allocation
- Category-based storage
- Nearest slot optimization

---

##  Author
Ravindra Yadav