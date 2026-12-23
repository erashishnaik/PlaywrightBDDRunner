@automation-exercise @test-case-14
Feature: Test Case 14 - Place Order Register while Checkout
  Scenario: Register during checkout and place an order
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
    When I enter a description in the comment text area
    And I click "Place Order"
    And I enter name on card, card number, CVC, expiration month and expiration year
    And I click "Pay and Confirm Order"
    Then verify "Your order has been placed successfully!" is visible
    When I click "Delete Account"
    Then verify "ACCOUNT DELETED!" is visible
    When I click "Continue"
