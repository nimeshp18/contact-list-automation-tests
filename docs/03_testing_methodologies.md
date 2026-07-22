# Test Methodologies: Black-Box vs. White-Box

Testing mechanics are split into two primary paradigms depending on whether internal code visibility is required.

## 1. White-Box Testing
White-box testing is a software testing technique where the internal structure, design, and coding of the software are visible to the tester.

### Common Types of White-Box Testing
* **Unit Testing:** Testing individual components to ensure they work in isolation.
* **Testing for Memory Leaks:** Monitoring system memory footprints.
* **Path Testing:** Ensuring all conditional paths and loops evaluate accurately.

---

## 2. Black-Box Testing
Black-Box Testing focuses entirely on the external behavior of the software. The primary goal is to ensure that the software does what it is supposed to do from the user's perspective. It validates that the software meets business requirements and provides a good user experience.

### Common Types of Black-Box Testing
* **Functional Testing:** Ensuring every requirement of the application works exactly as the business requirement states.
* **Unit Testing:** Testing individual components to ensure they work in isolation.
* **System Testing:** Testing the entire integrated software system to verify it meets all requirements.
* **Regression Testing:** Retesting the system after an update.
* **Smoke Testing:** Performed on a new build (version) of the software to ensure the most critical functions work.
* **Sanity Testing:** Performed on a stable build after specific code changes or bug fixes have been made.