@automation-exercise @test-case-22
Feature: Test Case 22 - Add to cart from Recommended items
  Scenario: Add a recommended product to the cart
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    And I scroll to the bottom of the page
    Then verify "RECOMMENDED ITEMS" is visible
    When I click "Add To Cart" on a recommended product
    And I click "View Cart"
    Then verify the product is displayed in the cart
