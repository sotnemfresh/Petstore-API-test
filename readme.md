# API Testing Report – Swagger Petstore

## Overview

This project contains automated API tests for the Swagger Petstore API using Jest, and Supertest.  
The goal is to validate core CRUD operations, handle negative scenarios, and test edge cases across multiple endpoints.

## Stack

Jest — test framework  
Supertest — HTTP request library  
Swagger Petstore API — test target

## How to setup/run

npm i
npm test

## Test Scope

Creating a pet
Retrieving a pet by ID
Updating an existing pet
Deleting a pet
Searching pets by status

In addition, negative and edge case scenarios are included to validate API robustness.

## Tested Scenarios

## Functional Testing:

A new pet is created using `POST /pet`
The same pet is retrieved using `GET /pet/{id}`
The pet is updated using `PUT /pet`
The updated data is verified using `GET /pet/{id}`
The pet is deleted using `DELETE /pet/{id}`

## Negative Testing:

Retrieving a pet using an invalid ID (`GET /pet/invalid-id`)  
- Expected: 404 Not Found  
- Result: 404 returned correctly

Creating a pet without required fields (`POST /pet`)  
- Expected: 400 Bad Request  
- Observation: API behavior is inconsistent and may return 200 OK depending on input

## Edge Case Testing:

Creating a pet with an extremely long name (1000 characters)  
- Result: API accepts the input and returns 200 OK  
- The returned data preserves the full name length correctly


## Query Parameter Testing:

- `GET /pet/findByStatus` was tested using query parameter `status=available`  
- The API returns an array of pets matching the requested status  
- Response structure is consistent and valid JSON array

--

## Test run:

PASS  ./pet.test.js
  Swagger Petstore API tests
    √ POST /pet - create new pet (536 ms)
    √ GET /pet/{id} - get created pet (482 ms)
    √ PUT /pet - update pet (473 ms)
    √ DELETE /pet/{id} - delete pet (476 ms)
    √ GET /pet/{id} - invalid ID (475 ms)
    √ POST /pet - missing required field (476 ms)
    √ POST /pet - very long name (473 ms)
    √ GET /pet/findByStatus - query parameter (730 ms)

Test Suites: 1 passed, 1 total
Tests:       8 passed, 8 total
Snapshots:   0 total
Time:        4.458 s, estimated 5 s
Ran all test suites.

--

## Observations

- The API correctly supports all basic CRUD operations  
- Data persistence works as expected across requests  
- Error handling is not fully consistent for invalid input cases  
- Some invalid requests still return `200 OK` instead of proper validation errors  
- Query parameter filtering works correctly and returns expected results  

--

## Conclusion

The Swagger Petstore API is suitable for demonstrating basic API testing concepts such as CRUD operations, query parameter usage, and lifecycle testing.  
However, the API has limitations in input validation and error handling, which makes negative testing results inconsistent compared to real-world production APIs.