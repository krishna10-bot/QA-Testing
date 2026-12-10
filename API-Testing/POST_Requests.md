# POST Requests – ServeIQ Nepal

## Overview

This document contains POST requests for manual API testing. These cover resource creation, authentication, user interaction, and data submission scenarios. Each example includes method, URL, headers, and request body.

## Table of Contents

1. [Sign Up](#1-sign-up)
2. [Sign In](#2-sign-in)
3. [Verify OTP](#3-verify-otp)
4. [Reservation](#4-reservation)
5. [Change Password](#5-change-password)

---

## 1. Sign Up

**Method:** POST

**URL:** https://api.serveiqnepal.com/api/auth/register

**Headers:**

- Content-Type: application/json
- Accept: application/json

**Body:**

```json
{
  "email": "example@gmail.com"
}
```

---

## 2. Sign In

**Method:** POST

**URL:** https://api.serveiqnepal.com/api/auth/login

**Headers:**

- Content-Type: application/json
- Accept: application/json

**Body:**

```json
{
  "email": "example@gmail.com",
  "password": "admin1234"
}
```

---

## 3. Verify OTP

**Method:** POST

**URL:** https://api.serveiqnepal.com/api/auth/login/otp-verify

**Headers:**

- Content-Type: application/json
- Accept: application/json

**Body:**

```json
{
  "code": "915255",
  "email": "example@gmail.com"
}
```

---

## 4. Reservation

**Method:** POST

**URL:** https://api.serveiqnepal.com/api/reservation

**Headers:**

- Content-Type: application/json
- Accept: application/json

**Body:**

```json
{
  "childrenCount": 1,
  "femaleCount": 1,
  "guestCount": 3,
  "guestEmail": "ram@gmail.com",
  "guestName": "ram gautam",
  "guestPhone": "9812345678",
  "isInternationalGuest": false,
  "maleCount": 1,
  "reservedFor": "2026-11-04T13:15:00.000Z",
  "tableId": "7c0a6928-fbd3-4a7c-bbe5-be8b14806a0e"
}
```

---

## 5. Change Password

**Method:** POST

**URL:** https://api.serveiqnepal.com/api/auth/change-password

**Headers:**

- Content-Type: application/json
- Accept: application/json

**Body:**

```json
{
  "newPassword": "admin1234",
  "oldPassword": "admin123"
}
```