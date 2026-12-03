# Bug Report – ServeIQ Nepal

## 1. Project Information

- Project Name: ServeIQ Nepal
- Website: https://web.serveiqnepal.com/
- Testing Type: Manual Testing
- Module: Reservation Management
- Related Test Case ID: TC32
- Bug ID: BUG-001

## 2. Bug Details

| Field | Details |
|---|---|
| Bug Title | System accepted a 5-digit phone number |
| Bug Description | The system accepted a 5-digit phone number instead of validating the required 10-digit phone number. |
| Module | Reservation Management |
| Steps to Reproduce | 1. Navigate to Reservation Management. |
| | 2. Click on Add Reservation. |
| | 3. Enter a 5-digit phone number in the phone number field. |
| | 4. Fill in the other required fields. |
| | 5. Submit the reservation. |
| Expected Result | The system should reject the invalid 5-digit phone number and display an appropriate validation message. |
| Actual Result | The system accepted the 5-digit phone number and allowed the reservation to be created. |
| Severity | Medium |
| Priority | Medium |
| Status | Fixed |
| Reported By | QA Tester |
| Environment | Web Application |

## 3. Screenshot Evidence

### Screenshot 1: Invalid Phone Number in Reservation Form

![Screenshot - Edit Reservation Form](screenshots/BUG-001.png)

**Observation:** The contact number field contains a 5-digit phone number (98123).

## 4. Retesting Details

- Developer fixed the phone number validation issue.
- Retested using a 5-digit phone number.
- The system rejected the invalid phone number.
- Retested using a valid 10-digit phone number.
- The system accepted the valid phone number.

## 5. Final Status

**Resolved**

The developer fixed the reported issue. After retesting, the system correctly rejected 5-digit phone numbers and accepted valid 10-digit phone numbers.