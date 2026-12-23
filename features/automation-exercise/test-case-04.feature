@automation-exercise @test-case-04 @registered-user
Feature: Test Case 4 - Logout User
  Scenario: Logout an authenticated user
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click on the "Signup / Login" button
    Then verify "Login to your account" is visible
    When I enter the correct email address and password
    And I click the "login" button
    Then verify "Logged in as username" is visible
    When I click "Logout"
    Then verify that the user is navigated to the login page
