# GET Requests – ServeIQ Nepal

## Table of Contents

1. Overview
2. Common Headers
3. Retrieve Profile
4. Retrieve Customers
5. Retrieve Reservations
6. Retrieve Orders
7. Retrieve Menu Categories
8. Retrieve Menu Items
9. Retrieve Payment History
10. Retrieve Subscription Details
11. Retrieve Dashboard Information

---

## 1. Overview

This document describes example GET request scenarios for manual API testing of the **ServeIQ Nepal** web application.They cover retrieving records and verifying that the returned information is accurate.

## 2. Common Headers

Use the headers required by the actual API. A typical authenticated GET request may use:

**Authorization:**
```http
Authorization: Bearer <token>
```

If the API requires an outlet identifier, include the header specified by the API.

For example:

```http
x-outlet-id: <outlet-id>
```

Do not send a header unless it is required by the endpoint.

---

## 3. Retrieve Profile

**Purpose:** Retrieve profile records and verify that staff information is returned correctly.

**Method:** GET

**URL:**
```http
https://api.serveiqnepal.com/api/auth/me/access
```

**Headers:**
```http
Authorization: Bearer <token>
```

**Expected Response:**

- Expected HTTP Status: `200 OK`
- The response should contain the profile records.
- Returned profile details should match the records.

---

## 4. Retrieve Customers

**Purpose:** Retrieve saved customer records and verify their information.

**Method:** GET

**URL:**
```http
https://api.serveiqnepal.com/api/customer
```

**Headers:**
```http
Authorization: Bearer <token>
x-outlet-id: <outlet-id>
```

**Expected Response:**

- Expected HTTP Status: `200 OK`
- The response should contain the saved customer records.
- Customer information should be consistent with the records displayed in Customer section.

---

## 5. Retrieve Reservations

**Purpose:** Retrieve reservation records and verify reservation information.

**Method:** GET

**URL:**
```http
https://api.serveiqnepal.com/api/reservation
```

**Headers:**
```http
Authorization: Bearer <token>
x-outlet-id: <outlet-id>
```

**Expected Response:**

- Expected HTTP Status: `200 OK`
- The response should contain the reservations available to the authenticated user or outlet.
- Reservation details, including the information supported by the API, should be accurate.
- The returned reservation data should be consistent with Reservation Management.

---

## 6. Retrieve orders

**Purpose:** Retrieve order records and verify order information and status.

**Method:** GET

**URL:**
```http
https://api.serveiqnepal.com/api/order/session/b1ce6a5b-1b57-4458-8e06-0d00069bc754
```

**Headers:**
```http
Authorization: Bearer <token>
x-outlet-id: <outlet-id>
```

**Expected Response:**

- Expected HTTP Status: `200 OK`
- The response should contain the available order records.
- Order details and status should match the records shown in Orders and billing.
- The response should reflect the latest saved order information according to the API behaviour.

---

## 7. Retrieve menu Categories

**Purpose:** Retrieve menu categories and verify their status.

**Method:** GET

**URL:**
```http
https://api.serveiqnepal.com/api/menu/categories?page=1&limit=20
```

**Headers:**
```http
Authorization: Bearer <token>
x-outlet-id: <outlet-id>
```

**Expected Response:**

- Expected HTTP Status: `200 OK`
- The response should contain the available menu categories.
- Category details and active/inactive status should match Category Management.
- Categories disabled in the application should behave according to the API's documented rules.

---

## 8. Retrieve Menu Items

**Purpose:** Retrieve menu items and verify their details and status.

**Method:** GET

**URL:**
```http
https://api.serveiqnepal.com/api/menu/items?page=1&limit=20
```

**Headers:**
```http
Authorization: Bearer <token>
x-outlet-id: <outlet-id>
```

**Expected Response:**

- Expected HTTP Status: `200 OK`
- The response should contain the menu items