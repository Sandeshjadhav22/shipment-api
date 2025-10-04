
# Shipment Creation & Processing API 🚀

A robust REST API built with Node.js, Express, and Prisma to process order data, interact with a third-party shipment creation service, and persist the results in a PostgreSQL database. 

---


## Features

- Retry mechanism that uses exponential backoff
- Retry Count
- Scalable

---
## 📁 Project Structure

```bash
shipment-api/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── api/
│   │   └── v1/
│   │       └── orders/
│   │           ├── order.controller.js
│   │           ├── order.routes.js
│   │           └── order.service.js
│   ├── config/
│   │   └── db.js
│   ├── utils/
│   │   └── retry.js
│   ├── app.js
│   └── server.js
├── .env
├── .gitignore
└── package.json
```

---

## ⚙️ Technologies Used

- **Nodejs**
- **Express.js**
- **Prisma ORM**
- **PostgreSQL**
- **Axios**
- **Nodemon**


---

## 🧩 API Endpoints

### 🔐 Create Order Endpoints (`/http://localhost:3000/api/v1/order/createOrder`)

| Method | Endpoint           | Description                        | 
|--------|--------------------|------------------------------------|
| POST    | `api/v1/order/createOrder`  | Create Shipment       |   

---


## 🚀 How to Run

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Sandeshjadhav22/shipment-api.git
   
   cd shipment-api

   npm install

   npm run dev



### Sample Request Body:
 ```bash
  {
    "order_id": "TESTORDER101",
    "pickup_location": "Openleaf HQ",
    "customer_name": "Omkar",
    "customer_address_line1": "Room 3, Lane 123265",
    "customer_pincode": "110001",
    "customer_city": "Delhi",
    "customer_state": "Delhi",
    "customer_country": "India",
    "customer_phone": "9400820477",
    "order_items": [
        {
            "sku": "Nike-shoes-40",
            "sku_mrp": 2340,
            "quantity": 1,
            "sku_name": "Nike shoes"
        }
    ],
    "dimensions": {
        "height": 10,
        "length": 10,
        "weight": 300,
        "breadth": 10
    },
    "order_type": "PREPAID",
    "cod_amount": "0"
}
```

### Success Response (201 Created):
   ```bash
   {
  "success": true,
  "message": "Shipment created and saved successfully!",
  "data": {
    "id": 1,
    "upload_wbn": "some_wbn_from_api",
    "refnum": "TESTORDER101",
    "success": true,
    "message": "Successfully Created",
    "chargeable_weight": 0.3,
    "courier_name": "DELHIVERY",
    "awb_code": "123456789012",
    "pickup_id": 12345,
    "createdAt": "2025-10-04T18:00:00.000Z"
  }
}
```

---
## Environment Variables

To run this project, you will need to add the following environment variables to your .env file

`DATABASE_URL`

`THIRD_PARTY_API_URL=`

`THIRD_PARTY_API_TOKEN=`

`PORT=`
