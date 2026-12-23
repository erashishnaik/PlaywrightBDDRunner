@automation-exercise @test-case-25
Feature: Test Case 25 - Verify Scroll Up using Arrow button
  Scenario: Scroll down and return to the top using the arrow
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I scroll down to the bottom of the page
    Then verify "SUBSCRIPTION" is visible
    When I click the arrow at the bottom right
    Then verify "Full-Fledged practice website for Automation Engineers" is visible on screen
