@automation-exercise @test-case-17
Feature: Test Case 17 - Remove Products From Cart
  Scenario: Remove a product from the cart
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I add a product to the cart
    And I click "Cart"
    Then verify that the cart page is displayed
    When I click "X" for a product
    Then verify the product is removed from the cart
