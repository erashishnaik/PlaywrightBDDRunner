@automation-exercise @test-case-08
Feature: Test Case 8 - Verify All Products and product detail page
  Scenario: View products and the first product details
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click on "Products"
    Then verify the user is navigated to "ALL PRODUCTS" successfully
    And verify the products list is visible
    When I click "View Product" for the first product
    Then verify the user is landed on the product detail page
    And verify product name, category, price, availability, condition and brand are visible
