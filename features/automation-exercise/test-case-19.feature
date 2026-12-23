@automation-exercise @test-case-19
Feature: Test Case 19 - View and Cart Brand Products
  Scenario: Browse products from multiple brands
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    And I click "Products"
    Then verify that brands are visible on the left side bar
    When I click a brand name
    Then verify the user is navigated to the brand page
    And verify brand products are displayed
    When I click another brand name
    Then verify the user is navigated to that brand page
