@automation-exercise @test-case-07
Feature: Test Case 7 - Verify Test Cases Page
  Scenario: Open the Test Cases page
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click on "Test Cases"
    Then verify the user is navigated to the test cases page successfully
