@automation-exercise @test-case-01
Feature: Test Case 1 - Register User
  Scenario: Register a new user and delete the account
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click on the "Signup / Login" button
    Then verify "New User Signup!" is visible
    When I enter name and email address
    And I click the "Signup" button
    Then verify that "ENTER ACCOUNT INFORMATION" is visible
    When I fill title, name, email, password and date of birth
    And I select "Sign up for our newsletter!"
    And I select "Receive special offers from our partners!"
    And I fill first name, last name, company, address, address2, country, state, city, zipcode and mobile number
    And I click the "Create Account" button
    Then verify that "ACCOUNT CREATED!" is visible
    When I click "Continue"
    Then verify "Logged in as username" is visible
    When I click "Delete Account"
    Then verify that "ACCOUNT DELETED!" is visible
    When I click "Continue"
