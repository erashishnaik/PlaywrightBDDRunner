@automation-exercise @test-case-05 @registered-user
Feature: Test Case 5 - Register User with existing email
  Scenario: Reject registration with an existing email
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click on the "Signup / Login" button
    Then verify "New User Signup!" is visible
    When I enter name and an already registered email address
    And I click the "Signup" button
    Then verify error "Email Address already exist!" is visible
