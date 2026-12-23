@automation-exercise @test-case-26
Feature: Test Case 26 - Verify Scroll Up without Arrow button
  Scenario: Scroll down and return to the top without the arrow
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I scroll down to the bottom of the page
    Then verify "SUBSCRIPTION" is visible
    When I scroll up to the top of the page
    Then verify "Full-Fledged practice website for Automation Engineers" is visible on screen
