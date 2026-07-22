# Automation Strategy & Playwright Foundations

## Definition & Core Purpose
Automation is the use of tools like Playwright, Selenium, or Cypress to execute tests automatically.
* **Purpose:** Reduce manual effort, increase speed and accuracy, and improve test coverage.

### How to Use Automation
1. Identify test cases to automate.
2. Choose a tool (e.g., Playwright).
3. Write test scripts.
4. Execute tests.
5. Analyze results & reports.

---

## Modern Tooling Focus: Playwright
Playwright is an automation testing framework used for Web UI Testing and API Testing.

### 1. Assertions in Playwright
Assertions verify that the application behaves as expected.
* **Purpose:** Validate results and mark a test as PASS or FAIL.

### 2. Annotations
Annotations provide extra information or control over test execution.
* **Purpose:** Helps tests look clean, controls test execution, and marks test behavior.

#### Different Test Method In Playwright

### 1. Manual Testing Method (The Foundation)

The manual testing method is essentially the foundation of software quality assurance. It’s about carefully walking through an application without automation tools, relying on human observation and structured test cases.

#### Purpose 
Manual testing ensures that the application behaves as expected by validating workflows against requirements. Testers identify core functional paths, write step‑by‑step test cases, and catch design gaps early in the development cycle.

### Process
1. Understand the business logic and requirements.
2. Create detailed test cases with input, action, and expected output.
3. Execute tests manually across different environments.
4. Record results and report defects.

### Limitations 
Manual execution is repetitive, time‑consuming, and prone to human error, especially when tests need to be rerun across multiple environments or after frequent code changes.

### Benifit 

1. Flexible for exploratory testing.
2. Useful for UI/UX validation.
3. Helps uncover unexpected issues that automation might miss.

### 2. Inline Scripting
Writing automated steps where the test logic, data, and web element UI locators (like IDs and XPaths) are all hardcoded directly inside each test script file.

### Purpose
Ideal for quick small test suites, or learning automation tool basics.

#### Limitation 
Lots of duplication. If multiple tests need login, you end up repeating the same selectors in every file.

### 3.Page Object Model (POM)
This is the professional, scalable approach to seperate test logic from UI selectors.Each page has its own class file (eg Loginpage.po.js) storing elements and actions.

### Benifit 
1. No duplication
2. Easy to maintainance
3. Readable Test.



