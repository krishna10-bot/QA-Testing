# Test Cases – ServeIQ Nepal

## 1. Authentication

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC01 | Sign Up | Enter email address, get verification code then setup password. | New account will be created successfully. | New account is created. | Pass |
| TC02 | Sign in with valid credentials | Enter valid email and password, then click Login. | User signs in and is redirected to the dashboard. | Signed in successfully and a pop up message "Login Sucessfully" is displayed in dashboard.  | Pass |
| TC03 | Login with an incorrect password | Enter valid email and incorrect password, then click Login. | Login is rejected and an appropriate error message is displayed. | "Password is required" message is displayed. | Pass |
| TC04 | Login with an incorrect email address | Enter incorrect email and valid password, then click Login. | Login is rejected and an appropriate error message is displayed. | "Enter a valid email" message is displayed. | Pass |
| TC05 | Login with empty required fields | Leave email and password fields empty and click Login. | Required-field validation messages should be displayed. | Required-field message are displayed. | Pass |
| TC06 | Verify password hiddens | Enter a password in the password field. | Password characters should be hidden by default. | Characters are hidden. | Pass |
| TC07 | Password visibility with eye button | Enter a password, then click eye button | Password should be visible. | Password is visible. | Pass |
| TC08 | Reset forgotten password | Open Forgot Password, enter a registered email, and submit. | Password reset request should be sent in registered email. | Password reset request is received in registered email. | Pass |
| TC08 | Sign out from the dashboard | Click Sign out | User should be logged out and returned to the login page. | Logged out successfully. | Pass |
| TC09 | Verify OTP during login for 2FA | Enter the received OTP during the authentication flow and submit. | OTP should be  verified and the authentication flow proceeds. | OTP is verified successfully. | Pass |

## 2. Profile Management

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC10 | Update profile information | Open Profile, update supported profile fields, and save. | Updated profile information should be saved and displayed. | Profile updated successfully. | Pass |
| TC11 | Verify that the user can change their password successfully | Click change password, enter current password, then enter new password and confirm new password. | Password should be changed. | New password updated successfully. | Pass |

## 3. Restaurant Layout

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC12 | Create restaurant layout | Open Restaurant Layout and create a layout. | Restaurant layout should be created successfully. | Restaurant layout is created successfully. | Pass |
| TC13 | Verify restaurant layout configuration | Verify the saved restaurant layout and its configuration/display. | Layout configuration and display should be correct. | Layout configuration and display was correct. | Pass |
| TC54 | Verify table and hall <br>status | Click Table & hall status section | Display table and hall details such as booked,guest capacity, opened by.   | Table and hall details is displayed successfully. | Pass |
| TC55 | Verify the total number of floors, tables, and halls displayed in the restaurant layout. | Navigate to Restaurant layout, Create a floor, Add tables and halls to the floor, then Observe the total count displayed at the top. | The system should correctly display the total number of floors, tables, and halls created in the restaurant layout..   | The system displays floor,  tables, and  hall successfully. | Pass |

## 4. Category Management

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC14 | Create a menu category | Open Category Management, add a category with valid details, and save. | Category should be saved and displayed in the category list. | Category is displayed sucessfully. | Pass |
| TC56 | Verify status of category | Click to Category section, then Click the toggle switch to change its status from ON to OFF. | The toggle switch should change its status between ON and OFF when clicked. When one cateogy is OFF then it should not be displayed in order.<br> | The toggle switch changes its status between ON and OFF when clicked. When one cateogy is OFF then it doesn't display in order. | Pass |

## 5. Menu Management

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC15 | Add a menu item | Open Menu Management, add a menu item with valid details, and save. | Menu item should be saved and displayed in the menu. | Menu item is displayed successfully. | Pass |
| TC16 | Verify menu item details | Open a menu item and verify its information and configuration. | Menu item details and configuration should be displayed correctly. | Menu item details is displayed correctly. | Pass |
| TC57 | Verify status of items | Click to items section, then Click the toggle switch to change its status from ON to OFF. | The toggle switch should change its status between ON and OFF when clicked. When one item is OFF then it should deactivate the item from order section. |  When one item is OFF then it deactivate that item from order section. | Pass |
| TC58 | Verify that the user can delete an existing item | Click to items section,select the item to delete, then delete the items | Selected items should be deleted. | Selected items are deleted successfully. | Pass |

## 6. Staff Management

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC17 | Add staff with valid details | Open Staff, click Add, enter valid staff details, and click Save. | Staff record should be saved and displayed in staff management.  | New staff is added successfully in staff management. | Pass |
| TC18 | Validate required fields when adding staff | Open Add Staff, leave required fields empty, and click Save. | Validation messages should appear and staff should not be added. | No new staff is added. | Pass |
| TC19 | Prevent duplicate staff contact details | Attempt to add staff using an existing email or phone number. | Duplicate staff record should be rejected. | Duplicate staff was rejected. | Pass |
| TC20 | Update staff duty status | Change a staff member's duty status and save. | Duty status should be updated. | Duty status is updated successfully. | Pass |
| TC21 | Update staff portal access | Change staff portal access setting and save. | Portal access setting should be updated as selected. | Portal access setting is updated. | Pass |
| TC22 | Verify portal access setting | Turn enable or disable to portal access setting. | Staff account should be activated or deactivated when turning ON/OFF to portal access respectively. | Staff account was activated or deactivated when turning ON/OFF to portal access respectively. | Pass |
| TC59 | Verify that the user can delete an existing staff | Click to staff section,then select remove staff member | The selected staff should be removed from staff management. | Selected staff was removed successfully. | Pass |

## 7. Reservation Management

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC23 | Create a reservation | Select an available table, date and time, enter reservation details, and submit. | Reservation should be created and the table should be reserved. | Table was reserved successfully. | Pass |
| TC24 | Prevent conflicting table reservations | Attempt to reserve an already reserved table | Conflicting reservation should be blocked with an appropriate message. | Message shown: This table already has a reservation around that time. | Pass |
| TC25 | Validate reservation phone number | Submit a reservation using a 5-digit phone number, then check a valid 10-digit number. | Invalid number should be rejected and valid 10-digit number should be accepted. | 5-digit phone number was rejected; 10-digit phone number accepted. | Pass |
| TC26 | Reserve multiple tables for the same customer and time | Reserve Table A and Table B for the same person and time using the same phone number. | Both reservations should be permitted if the tables are available. | Both reservations were accepted. | Pass |
| TC50 | Reservation actions should be displayed successfully | Click each action buttons on existing reservation  | All reservation action buttons (Check-in, Reschedule, Edit and Cancel) should be visible, properly displayed and functional. | All reservation action buttons are visible, properly displayed and working as expected. | Pass |

## 8. Order Management

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC27 | Create a new order | Create a new order and verify it is created for processing. | Order should be created. | Order is placed successfully. | Pass |
| TC28 | Verify order status updates | Observe the order and verify status updates during processing. | Order status should be updated correctly. | Order status is updated sucessfully.  | Pass |
| TC29 | Verify order notification | Place a new order and verify the order-related notification. | Notification should be displayed or received as expected. | Active staff(waiter) receives the notification. | Pass |
| TC30 | Verify dashboard after order completion and payment | Complete an order and payment, then open Dashboard. | Dashboard should reflects the completed order. | Dashboard is  updated correctly. | Pass |
| TC31 | View order overview | Open Order Overview. | Order overview information should displayed correctly. | Order overview is displayed correctly. | Pass |
| TC32 | Verify top-selling items | Open Order Overview and check top-selling items. | Top-selling items should be displayed based on available data. | Top-selling items is displayed. | Pass |
| TC51 | Verify Recent Orders section | Navigate to the dashboard,then Locate the Recent Orders section. | Recent order records should be visible on the<br> dashboard with correct order details. | Recent order records are visible on the dashboard with their details properly displayed. | Pass |

## 9. Kitchen Display

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC33 | Display order in Kitchen Display | Place a new order and open Kitchen Display. | Newly placed order should appears on kitchen display. | Order appeared on the kitchen display. | Pass |
| TC34 | Verify order details in Kitchen Display | Open an order on Kitchen Display and inspect the displayed order information. | Order information should be accurate and complete. | Order information is accurate and complete. | Pass |
| TC35 | Verify order display during processing | Observe order display behavior as the order progresses through processing. | Kitchen display behavior should be correct during processing. | Kitchen display behavior is correct during processing. | Pass |

## 10. Billing and Payment

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC36 | Generate an order bill | Generate a bill for an order. | Bill should be generated with the correct order details. | Bill is generated with correct order details. | Pass |
| TC37 | Complete payment using an available method | Open an order, select an available payment method, and complete payment. | Payment should be completed and payment status should be updated with available payment method. | Payment is completed successfully. | Pass |
| TC38 | Validate payment amount with decimal digits | Process an amount containing decimal digits, such as Rs 29.999, where supported. | Amount should be handled according to system rounding/payment rules. | Amount is handled successfully.Example: Rs 29.999 was converted to Rs 30. | Pass |
| TC39 | Verify bill and payment status | Verify bill details and payment status after payment completion. | Bill information and payment status should be correct. | Bill information and payment status is correct. | Pass |
| TC53 | Verify payment history | Click Orders and billing section , then click payments button | Payment history records should be visible with correct payment details, amount, date and status. | Payment history records are visible with details properly displayed. | Pass |

## 11. Customer Management

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC40 | Add a customer | Open Customer Management, enter valid customer details, and save. | New Customer should be added. | New customer is added successfully. | Pass |
| TC41 | Validate customer form inputs | Submit the customer form with invalid or missing required information. | Validation messages should appear and invalid data should be rejected. | Validation messages is appeared and invalid data is rejected. | Pass |
| TC42 | View saved customer record | Open the customer record/list after creating a customer. | Saved customer information should be displayed accurately. | Saved customer information is displayed accurately | Pass |
| TC64 | Verify that the user can delete an existing customer. | Click to Customers from organization section, select an existing customer,then check for the delete option. | The system should provide an option to delete an existing customer. | No delete option is available for the added customer. | Fail |

## 12. Notifications

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC43 | Verify waiter notification for new order | Place a new order and check the notification received by the active waiter. | Active waiter should receives an order notification. | Active waiter was receiving the notification. | Pass |
| TC44 | Verify waiter notification for new reservation | Create a new reservation and check the notification received by the active waiter. | Active waiter should receives a reservation notification. | Active waiter receives the notification. | Pass |

## 13. Printing

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC45 | Initiate KOT printing | Place an order and initiate KOT printing, where printer setup is available. | KOT should be generated with correct order details and sent for printing. | KOT is generated with valid order details. | Pass |
| TC46 | Verify order printing behavior | Place an order and verify the configured printing behavior. | Printing behavior should follows system configuration. | Printing behavior follows system configuration. | Pass |

## 14. Organization Settings

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC47 | Update organization settings | Open Organization Settings, update supported settings, and save. | Settings should be saved and displayed correctly. | Setting is saved and displayed correctly. | Pass |
| TC48 | Validate email format in organization settings | Enter an invalid email format in Organization Settings and attempt to save. | Invalid email should be rejected with an appropriate validation message. | Invalid email is rejected and  "Enter a valid email " message is displayed. | Pass |
| TC60 | Verify that the system accepts valid organizational details. | Click the properties section, select the organization, then click settings section. | The system should accept valid details and save the restaurant information successfully. | The system successfully accepts and saves the valid restaurant details. | Pass |

## 15. Dashboard

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC49 | verify Dashboard updates | Place an order,serve food,then make the payment | Dashboard should be automatically updated. | Dashboard is  updated correctly. | Pass |
|  TC51 | Verify top selling items | Navigate to the dashboard,then locate top selling items. | Top-selling items should be displayed based on available data. | Top-selling items is displayed. | Pass |
| TC52 | Verify operation<br> section details | Navigate to the dashboard, then locate the <br>Operations section  | Operations section should display current running operation. | Current running operation is displayed correctly | Pass |
| TC65 | Verify that the system displays recorded activities across outlets. | Click to Administration section, click to Setting, then select Activity Log  | The system should display activity date, action, performed by, and outlet correctly. | The system successfully displays the activity logs with the correct details. | Pass |

## 16. Finance

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC61 | Verify that all financial details are displayed correctly. | Navigate to Finance section , select a date filter, and verify all displayed financial details. | The system should display accurate financial information. | The Finance dashboard displays all financial details correctly. | Pass |

## 17. Subscription

| Test Case ID | Test Scenario | Steps to Execute | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- | --- |
| TC62 | Verify that the user can view their current subscription details. | Click to Subscription, then view the current subscription details. | The system should display the current subscription plan, price, status, and validity period | The system successfully displays the current subscription details. | Pass |
| TC63  | Verify that the user can view available subscription plans, their prices, and request monthly or yearly plans. | Click to Subscription, select to request button, then choose the desired plan | The system should display available plans with their respective prices and allow the user to submit a request for a monthly or yearly plan. | The system successfully submits the subscription plan request. | Pass |
