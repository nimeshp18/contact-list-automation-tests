# Test Cases: User Login Verification

## Test Case 1: Verify successful login with valid credentials
* **Pre-conditions:** User is on the login page and has a registered account.
* **Test Steps:**
  1. Enter a valid username in the username field.
  2. Enter a valid password in the password field.
  3. Click the "Login" button.
* **Expected Result:** The user is successfully redirected to the dashboard page, and a success message appears.
* **Status:** PASS / FAIL

---

## Test Case 2: Verify error message with invalid password
* **Pre-conditions:** User is on the login page.
* **Test Steps:**
  1. Enter a valid username in the username field.
  2. Enter an incorrect password in the password field.
  3. Click the "Login" button.
* **Expected Result:** System stays on the login page must  displays an error message saying "Invalid credentials".
* **Status:** PASS / FAIL