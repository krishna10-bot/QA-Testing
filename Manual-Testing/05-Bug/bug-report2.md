# Bug Report -- ServeIQ Nepal

## 1. Project Information

-   Testing Type: Manual Testing
-   Bug ID: BUG-002

## 2. Bug Details

  -----------------------------------------------------------------------
  Field                               Details
  ----------------------------------- -----------------------------------
  Bug Title                           System accepted an invalid support
                                      email address

  Bug Description                     The system accepted the invalid
                                      email address `+@gmail.com` in the
                                      Support email field instead of
                                      validating the email format.

  Module                              Organization Profile

  Steps to Reproduce                  1\. Navigate to the Organization
                                      Profile page.

                                      2\. Go to the Contact & Location
                                      section.

                                      3\. Enter `+@gmail.com` in the
                                      Support email field.

                                      4\. Fill in the other required
                                      fields.

                                      5\. Click on Save organization
                                      profile.

  Expected Result                     The system should reject the
                                      invalid email address and display
                                      an appropriate validation message.
                                      The organization profile should not
                                      be saved until a valid email
                                      address is entered.

  Actual Result                       The system accepted the invalid
                                      email address `+@gmail.com` and
                                      allowed the organization profile to
                                      be saved.

  Severity                            Medium

  Priority                            Medium

  Status                              Open

  Environment                         Web Application (Google Chrome,)
                                      
  -----------------------------------------------------------------------

## 3. Screenshot Evidence

### Screenshot: Invalid Email Address Accepted in Organization Profile

![Screenshot - Invalid Support Email Accepted](bug2.png)

**Observation:** The Support email field contains the invalid email
address `+@gmail.com`, and the Save organization profile button is
available.

## 4. Retesting Details

-   Not retested yet.
-   The issue is awaiting developer review and fixing.

## 5. Final Status

**Open**

The system currently accepts an invalid support email address. The issue
needs to be fixed and retested to confirm that invalid email formats are
rejected.
