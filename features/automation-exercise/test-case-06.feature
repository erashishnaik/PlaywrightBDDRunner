@automation-exercise @test-case-06
Feature: Test Case 6 - Contact Us Form
  Scenario: Submit the contact form successfully
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click on "Contact Us"
    Then verify "GET IN TOUCH" is visible
    When I enter name, email, subject and message
    And I upload a file
    When I submit the contact form and accept the confirmation dialog
    Then verify success message "Success! Your details have been submitted successfully." is visible
    When I click "Home"
    Then verify that the home page is displayed successfully
