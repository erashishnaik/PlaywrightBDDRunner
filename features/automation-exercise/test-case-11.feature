@automation-exercise @test-case-11
Feature: Test Case 11 - Verify Subscription in Cart page
  Scenario: Subscribe from the cart page
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click "Cart"
    And I scroll down to the footer
    Then verify text "SUBSCRIPTION" is visible
    When I enter an email address
    And I click the arrow button
    Then verify "You have been successfully subscribed!" is visible
