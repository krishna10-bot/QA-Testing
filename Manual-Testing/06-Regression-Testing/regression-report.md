# Regression Testing Report – ServeIQ Nepal

## 1. Project Information

- Testing Method: Manual Testing
- Related Test Case ID: TC32

## 2. Bug Details

| Field | Details |
| --- | --- |
| Bug Title | System accepted a 5-digit phone number |
| Module | Reservation Management |
| Description | The system was accepting a 5-digit phone number when creating a reservation. |
| Expected Result | The system should reject an invalid 5-digit phone number and accept a valid 10-digit phone number. |
| Initial Result | The system accepted a 5-digit phone number. |
| Fix Status | Fixed by the developer |

## 3. Regression Test Execution

| Test Case ID | Test Scenario | Test Steps | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| RT01 | Verify reservation phone number validation with 5 digits | Enter a 5-digit phone number while creating a reservation and submit. | The system should reject the 5-digit phone number and display an appropriate validation message. | The 5-digit phone number was rejected. | Pass |
| RT02 | Verify reservation phone number validation with 10 digits | Enter a valid 10-digit phone number while creating a reservation and submit. | The system should accept the valid 10-digit phone number. | The 10-digit phone number was accepted. | Pass |

## 4. Regression Testing Summary

| Total Test Cases | Passed | Failed | Blocked | Not Executed |
| --- | --- | --- | --- | --- |
| 2 | 2 | 0 | 0 | 0 |

## 5. Conclusion

The phone number validation bug was fixed. After retesting, the system rejected the 5-digit phone number and accepted the valid 10-digit phone number. The reported issue was resolved successfully.

