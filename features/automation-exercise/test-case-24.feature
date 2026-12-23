@automation-exercise @test-case-24
Feature: Test Case 24 - Download Invoice after purchase order
  Scenario: Download an invoice after placing an order
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I add a product to the cart
    And I click "Cart"
    Then verify that the cart page is displayed
    When I click "Proceed To Checkout"
    And I click "Register / Login"
    And I fill all signup details and create account
    Then verify "ACCOUNT CREATED!" is visible
    When I click "Continue"
    Then verify "Logged in as username" is visible
    When I click "Cart"
    And I click "Proceed To Checkout"
    Then verify address details and review your order
    When I enter a description
    And I click "Place Order"
    And I enter name on card, card number, CVC, expiration month and expiration year
    And I click "Pay and Confirm Order"
    Then verify "Your order has been placed successfully!" is visible
    When I click "Download Invoice"
    Then verify the invoice is downloaded successfully
    When I click "Continue"
    And I click "Delete Account"
    Then verify "ACCOUNT DELETED!" is visible
    When I click "Continue"
