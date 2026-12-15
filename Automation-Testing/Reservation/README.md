# Reservation Creation Automation Testing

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

**Scenario:** Verify that a user can successfully create a reservation.

## Automated Test Steps

1. Open the ServeIQ Nepal login page.
2. Enter valid email and password.
3. Log in to the application.
4. Wait for the dashboard to load.
5. Click the Add button.
6. Enter guest name.
7. Enter contact number.
8. Enter estimated guest counts:
   - Male: 1
   - Female: 0
   - Children: 0
9. Select guest origin.
10. Select floor/area.
11. Select Table 1.
12. Click the Add Reservation button.
13. Wait for the reservation submission to complete.

## Test Data

| Field | Test Data |
|---|---|
| Guest Name | ram |
| Contact Number | 9812345678 |
| Male | 1 |
| Female | 0 |
| Children | 0 |
| Guest Origin | 20 |
| Table | Table 1 |
| Table Capacity | 4 seats |

## Expected Result

- User should successfully log in.
- Add Reservation form should open.
- Guest details should be accepted.
- Floor/area and table should be selectable.
- Reservation should be successfully created.

## Actual Result

Reservation was successfully created in the ServeIQ Nepal application.

## Test Status
**PASS**

## Conclusion
The Reservation Creation automation test was executed successfully using Playwright. All required reservation details were entered, and the reservation was successfully created.