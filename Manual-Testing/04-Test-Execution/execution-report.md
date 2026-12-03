# Test Execution Report – ServeIQ Nepal

## 1. Project Information

- Project Name: ServeIQ Nepal
- Website: https://web.serveiqnepal.com/
- Testing Type: Manual Testing

## 2. Test Execution Summary

| Total Test Cases | Passed | Failed | Blocked | Not Executed |
| --- | --- | --- | --- | --- |
| 67 | 66 | 1 | 0 | 0 |

## 3. Test Execution Details

| Test Case ID | Test Scenario | Actual Result | Status | Remarks |
| --- | --- | --- | --- | --- |
| TC01 | Sign Up | New account is created. | Pass |  |
| TC02 | Sign in with valid credentials | Signed in successfully and a pop up message "Login Sucessfully" is displayed in dashboard. | Pass |  |
| TC03 | Login with an incorrect password | "Password is required" message is displayed. | Pass |  |
| TC04 | Login with an incorrect email address | "Enter a valid email" message is displayed. | Pass |  |
| TC05 | Login with empty required fields | Required-field message are displayed. | Pass |  |
| TC06 | Verify password hiddens | Characters are hidden. | Pass |  |
| TC07 | Password visibility with eye button | Password is visible. | Pass |  |
| TC08 | Reset forgotten password | Password reset request is received in registered email. | Pass |  |
| TC09 | Sign out from the dashboard | Logged out successfully. | Pass |  |
| TC10 | Verify OTP during login for 2FA | OTP is verified successfully. | Pass |  |
| TC11 | Update profile information | Profile updated successfully. | Pass |  |
| TC12 | Verify that the user can change their password successfully | New password updated successfully. | Pass |  |
| TC13 | Create restaurant layout | Restaurant layout is created successfully. | Pass |  |
| TC14 | Verify restaurant layout configuration | Layout configuration and display was correct. | Pass |  |
| TC15 | Verify table and hall <br>status | Table and hall details is displayed successfully. | Pass |  |
| TC16 | Verify the total number of floors, tables, and halls displayed in the restaurant layout. | The system displays floor,  tables, and  hall successfully. | Pass |  |
| TC17 | Create a menu category | Category is displayed sucessfully. | Pass |  |
| TC18 | Verify status of category | The toggle switch changes its status between ON and OFF when clicked. When one cateogy is OFF then it doesn't display in order. | Pass |  |
| TC19 | Add a menu item | Menu item is displayed successfully. | Pass |  |
| TC20 | Verify menu item details | Menu item details is displayed correctly. | Pass |  |
| TC21 | Verify status of items | When one item is OFF then it deactivate that item from order section. | Pass |  |
| TC22 | Verify that the user can delete an existing item | Selected items are deleted successfully. | Pass |  |
| TC23 | Add staff with valid details | New staff is added successfully in staff management. | Pass |  |
| TC24 | Validate required fields when adding staff | No new staff is added. | Pass |  |
| TC25 | Prevent duplicate staff contact details | Duplicate staff was rejected. | Pass |  |
| TC26 | Update staff duty status | Duty status is updated successfully. | Pass |  |
| TC27 | Update staff portal access | Portal access setting is updated. | Pass |  |
| TC28 | Verify portal access setting | Staff account was activated or deactivated when turning ON/OFF to portal access respectively. | Pass |  |
| TC29 | Verify that the user can delete an existing staff | Selected staff was removed successfully. | Pass |  |
| TC30 | Create a reservation | Table was reserved successfully. | Pass |  |
| TC31 | Prevent conflicting table reservations | Message shown: This table already has a reservation around that time. | Pass |  |
| TC32 | Validate reservation phone number | 5-digit phone number was rejected; 10-digit phone number accepted. | Pass |  |
| TC33 | Reserve multiple tables for the same customer and time | Both reservations were accepted. | Pass |  |
| TC34 | Reservation actions should be displayed successfully | All reservation action buttons are visible, properly displayed and working as expected. | Pass |  |
| TC35 | Create a new order | Order is placed successfully. | Pass |  |
| TC36 | Verify order status updates | Order status is updated sucessfully. | Pass |  |
| TC37 | Verify order notification | Active staff(waiter) receives the notification. | Pass |  |
| TC38 | Verify dashboard after order completion and payment | Dashboard is  updated correctly. | Pass |  |
| TC39 | View order overview | Order overview is displayed correctly. | Pass |  |
| TC40 | Verify top-selling items | Top-selling items is displayed. | Pass |  |
| TC41 | Verify Recent Orders section | Recent order records are visible on the dashboard with their details properly displayed. | Pass |  |
| TC42 | Display order in Kitchen Display | Order appeared on the kitchen display. | Pass |  |
| TC43 | Verify order details in Kitchen Display | Order information is accurate and complete. | Pass |  |
| TC44 | Verify order display during processing | Kitchen display behavior is correct during processing. | Pass |  |
| TC45 | Generate an order bill | Bill is generated with correct order details. | Pass |  |
| TC46 | Complete payment using an available method | Payment is completed successfully. | Pass |  |
| TC47 | Validate payment amount with decimal digits | Amount is handled successfully.Example: Rs 29.999 was converted to Rs 30. | Pass |  |
| TC48 | Verify bill and payment status | Bill information and payment status is correct. | Pass |  |
| TC49 | Verify payment history | Payment history records are visible with details properly displayed. | Pass |  |
| TC50 | Add a customer | New customer is added successfully. | Pass |  |
| TC51 | Validate customer form inputs | Validation messages is appeared and invalid data is rejected. | Pass |  |
| TC52 | View saved customer record | Saved customer information is displayed accurately | Pass |  |
| TC53 | Verify that the user can delete an existing customer. | No delete option is available for the added customer. | Fail | No delete option is available for the added customer. |
| TC54 | Verify waiter notification for new order | Active waiter was receiving the notification. | Pass |  |
| TC55 | Verify waiter notification for new reservation | Active waiter receives the notification. | Pass |  |
| TC56 | Initiate KOT printing | KOT is generated with valid order details. | Pass |  |
| TC57 | Verify order printing behavior | Printing behavior follows system configuration. | Pass |  |
| TC58 | Update organization settings | Setting is saved and displayed correctly. | Pass |  |
| TC59 | Validate email format in organization settings | Invalid email is rejected and  "Enter a valid email " message is displayed. | Pass |  |
| TC60 | Verify that the system accepts valid organizational details. | The system successfully accepts and saves the valid restaurant details. | Pass |  |
| TC61 | verify Dashboard updates | Dashboard is  updated correctly. | Pass |  |
| TC62 | Verify top selling items | Top-selling items is displayed. | Pass |  |
| TC63 | Verify operation<br> section details | Current running operation is displayed correctly | Pass |  |
| TC64 | Verify that the system displays recorded activities across outlets. | The system successfully displays the activity logs with the correct details. | Pass |  |
| TC65 | Verify that all financial details are displayed correctly. | The Finance dashboard displays all financial details correctly. | Pass |  |
| TC66 | Verify that the user can view their current subscription details. | The system successfully displays the current subscription details. | Pass |  |
| TC67 | Verify that the user can view available subscription plans, their prices, and request monthly or yearly plans. | The system successfully submits the subscription plan request. | Pass |  |

## 4. Execution Result

- Total test cases executed: 67
- Passed: 66
- Failed: 1
- Failed test case: TC53 – Verify that the user can delete an existing customer.

## 5. Remarks

TC53 failed because no delete option is available for the added customer.
