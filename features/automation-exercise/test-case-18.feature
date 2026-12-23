@automation-exercise @test-case-18
Feature: Test Case 18 - View Category Products
  Scenario: Browse a women and men category
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the categories are visible on the left side bar
    When I click on "Women"
    And I click "Dress" under "Women"
    Then verify "WOMEN - DRESS PRODUCTS" is displayed
    When I click a "Men" sub-category
    Then verify the user is navigated to the selected category page
