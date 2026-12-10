# PATCH Requests – ServeIQ Nepal

## Overview

This document contains PATCH requests for manual API testing. These cover updating profile details and organization information. Each example includes method, URL, headers, and request body.

## Table of Contents

1. [Update Profile Details](#1-update-profile-details)
2. [Update Organization](#2-update-organization)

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