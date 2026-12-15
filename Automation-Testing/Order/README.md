# Order Creation Automation Testing

## Project
ServeIQ Nepal

## Application URL
https://web.serveiqnepal.com/

## Testing Type
Functional Testing (Automation Testing)

## Testing Tools
- Playwright
- JavaScript
- Node.js
- VS Code

## Test Scenario

**Scenario:** Verify successful order creation in the ServeIQ Nepal application.

## Automated Test Steps

1. Open the ServeIQ Nepal login page.
2. Enter email and password.
3. Click the Sign In button.
4. Click the New Order button.
5. Select Tea from the available items.
6. Click the Add to Cart button.
7. Open the Select Table or Hall option.
8. Select Table 2 on the Ground Floor.
9. Click the Place Order & Print KOT button.

## Test Data

| Field | Test Data |
|---|---|
| Login Email | example@gmail.com |
| Password | example1234 |
| Order Item | Tea |
| Table | Table 2 |
| Floor | Ground Floor |
| Order Action | Place Order & Print KOT |

## Expected Result
- User should successfully log in.
- New Order interface should open.
- Tea should be added to the cart.
- User should be able to select Table 2.
- Order should be successfully placed.
- KOT (Kitchen Order Ticket) should be generated for the order.

## Actual Result
The order was placed successfully. 

## Test Status
**PASS**

