@automation-exercise @test-case-10
Feature: Test Case 10 - Verify Subscription in home page
  Scenario: Subscribe from the home page
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I scroll down to the footer
    Then verify text "SUBSCRIPTION" is visible
    When I enter an email address
    And I click the arrow button
    Then verify "You have been successfully subscribed!" is visible
