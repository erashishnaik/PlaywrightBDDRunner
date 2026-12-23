@automation-exercise @api
Feature: Automation Exercise API scenarios

  Scenario: API 1 - get all products
    When I send a GET request to "/api/productsList"
    Then the API status code should be 200
    And the API response should contain "products"

  Scenario: API 2 - POST to all products list
    When I send a POST request to "/api/productsList"
    Then the API status code should be 405
    And the API message should contain "not supported"

  Scenario: API 3 - get all brands
    When I send a GET request to "/api/brandsList"
    Then the API status code should be 200
    And the API response should contain "brands"

  Scenario: API 4 - PUT to all brands list
    When I send a PUT request to "/api/brandsList"
    Then the API status code should be 405
    And the API message should contain "not supported"

  Scenario: API 5 - search for a product
    When I POST "search_product" with "top" to "/api/searchProduct"
    Then the API status code should be 200
    And the API response should contain "products"

  Scenario: API 6 - search without a parameter
    When I send a POST request to "/api/searchProduct"
    Then the API status code should be 400
    And the API message should contain "search_product parameter is missing"

  Scenario: API 7 - verify login with valid details
    Given I create an API test account
    When I POST the test account login details to "/api/verifyLogin"
    Then the API status code should be 200
    And the API message should contain "User exists"

  Scenario: API 8 - verify login without email
    When I POST "password" with "Password123!" to "/api/verifyLogin"
    Then the API status code should be 400
    And the API message should contain "email or password parameter is missing"

  Scenario: API 9 - DELETE verify login
    When I send a DELETE request to "/api/verifyLogin"
    Then the API status code should be 405
    And the API message should contain "not supported"

  Scenario: API 10 - verify login with invalid details
    When I POST invalid login details to "/api/verifyLogin"
    Then the API status code should be 404
    And the API message should contain "User not found"

  Scenario: API 11 - create a user account
    When I create the test account through "/api/createAccount"
    Then the API status code should be 201
    And the API message should contain "User created"

  Scenario: API 12 - delete a user account
    Given I create an API test account
    When I delete the test account through "/api/deleteAccount"
    Then the API status code should be 200
    And the API message should contain "Account deleted"

  Scenario: API 13 - update a user account
    Given I create an API test account
    When I update the test account through "/api/updateAccount"
    Then the API status code should be 200
    And the API message should contain "User updated"

  Scenario: API 14 - get user details by email
    Given I create an API test account
    When I get test account details through "/api/getUserDetailByEmail"
    Then the API status code should be 200
    And the API response should contain "user"
