@automation-exercise @test-case-23
Feature: Test Case 23 - Verify address details in checkout page
  Scenario: Verify delivery and billing addresses
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click "Signup / Login"
    And I fill all signup details and create account
    Then verify "ACCOUNT CREATED!" is visible
    When I click "Continue"
    Then verify "Logged in as username" is visible
    When I add a product to the cart
    And I click "Cart"
    Then verify that the cart page is displayed
    When I click "Proceed To Checkout"
    Then verify the delivery address matches the registration address
    And verify the billing address matches the registration address
    When I click "Delete Account"
    Then verify "ACCOUNT DELETED!" is visible
    When I click "Continue"
