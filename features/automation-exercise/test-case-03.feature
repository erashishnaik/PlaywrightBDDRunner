@automation-exercise @test-case-03
Feature: Test Case 3 - Login User with incorrect email and password
  Scenario: Reject invalid login credentials
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click on the "Signup / Login" button
    Then verify "Login to your account" is visible
    When I enter an incorrect email address and password
    And I click the "login" button
    Then verify error "Your email or password is incorrect!" is visible
