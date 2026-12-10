# PATCH Requests – ServeIQ Nepal

## Overview

This document contains PATCH requests for manual API testing. These cover updating profile details, organization information, and cancelling reservations and orders. Each example includes method, URL, headers, and request body.

## Table of Contents

1. [Update Profile Details](#1-update-profile-details)
2. [Update Organization](#2-update-organization)
3. [Reservation Cancel](#3-reservation-cancel)
4. [Order Cancel](#4-order-cancel)

---

## 1. Update Profile Details

**Method:** PATCH

**URL:** https://api.serveiqnepal.com/api/auth/me

**Headers:**

- Authorization: Bearer `<token>`
- Content-Type: application/json
- Accept: application/json

**Body:**

```json
{
  "fullName": "kc",
  "phone": null
}
```

---

## 2. Update Organization

**Method:** PATCH

**URL:** https://api.serveiqnepal.com/api/organization

**Headers:**

- Authorization: Bearer `<token>`
- Content-Type: application/json
- Accept: application/json

**Body:**

```json
{
  "defaultCurrency": "NPR",
  "defaultTimezone": "Asia/Kathmandu",
  "headquarters": "ktm",
  "legalName": "lakesideView",
  "name": "Daddy's Express",
  "supportEmail": "+@gmail.com",
  "supportPhone": "9812345679"
}
```

---

## 3. Reservation Cancel

**Method:** PATCH

**URL:** https://api.serveiqnepal.com/api/reservation/2ffb80fe-7f5c-47d3-89e4-61037ebc7943/cancel

**Headers:**

- Authorization: Bearer `<token>`
- x-outlet-id: `<outlet-id>`
- Content-Type: application/json
- Accept: application/json

**Body:**

```json
{
  "reason": "Guest request"
}
```

---

## 4. Order Cancel

**Method:** PATCH

**URL:** https://api.serveiqnepal.com/api/kitchen/orders/c72d6843-9a7a-4e44-9b31-3aeafa267906/cancel

**Headers:**

- Authorization: Bearer `<token>`
- x-outlet-id: `<outlet-id>`
- Content-Type: application/json
- Accept: application/json

**Body:**

```json
{
  "reason": "Customer changed mind"
}
```