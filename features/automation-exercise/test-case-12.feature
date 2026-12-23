@automation-exercise @test-case-12
Feature: Test Case 12 - Add Products in Cart
  Scenario: Add two products to the cart
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click "Products"
    And I hover over the first product
    And I click "Add to cart"
    And I click "Continue Shopping"
    And I hover over the second product
    And I click "Add to cart"
    And I click "View Cart"
    Then verify both products are added to the cart
    And verify their prices, quantity and total price
