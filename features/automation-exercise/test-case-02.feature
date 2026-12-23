@automation-exercise @test-case-02 @registered-user
Feature: Test Case 2 - Login User with correct email and password
  Scenario: Login with a registered user
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click on the "Signup / Login" button
    Then verify "Login to your account" is visible
    When I enter the correct email address and password
    And I click the "login" button
    Then verify "Logged in as username" is visible
    When I click "Delete Account"
    Then verify that "ACCOUNT DELETED!" is visible
