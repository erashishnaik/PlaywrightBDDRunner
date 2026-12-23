@automation-exercise @test-case-20 @registered-user
Feature: Test Case 20 - Search Products and Verify Cart After Login
  Scenario: Preserve searched products in the cart after login
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    And I click "Products"
    Then verify the user is navigated to "ALL PRODUCTS" successfully
    When I enter a product name in the search input
    And I click the search button
    Then verify "SEARCHED PRODUCTS" is visible
    And verify all related products are visible
    When I add those products to the cart
    And I click "Cart"
    Then verify those products are visible in the cart
    When I click "Signup / Login"
    And I submit login details
    And I return to the cart page
    Then verify the searched products remain visible in the cart
