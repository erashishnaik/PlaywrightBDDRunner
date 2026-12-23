@automation-exercise @test-case-09
Feature: Test Case 9 - Search Product
  Scenario: Search for a product
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click on "Products"
    Then verify the user is navigated to "ALL PRODUCTS" successfully
    When I enter a product name in the search input
    And I click the search button
    Then verify "SEARCHED PRODUCTS" is visible
    And verify all the products related to the search are visible
