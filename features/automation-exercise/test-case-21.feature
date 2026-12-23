@automation-exercise @test-case-21
Feature: Test Case 21 - Add review on product
  Scenario: Submit a product review
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    And I click "Products"
    Then verify the user is navigated to "ALL PRODUCTS" successfully
    When I click "View Product"
    Then verify "Write Your Review" is visible
    When I enter name, email and review
    And I click "Submit"
    Then verify "Thank you for your review." is visible
