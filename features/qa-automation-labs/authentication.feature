@qa-labs-api @qa-labs-auth
Feature: QA Automation Labs API authentication

  Scenario: Login returns bearer and refresh tokens
    When I log in with the QA Automation Labs demo credentials
    Then the API status code should be 200
    And the login response should match the expected JSON

  Scenario: Invalid login credentials are rejected
    When I log in with invalid QA Automation Labs credentials
    Then the API status code should be 401

  Scenario: Login rejects a missing password
    When I log in to QA Automation Labs without a password
    Then the API status code should be 422

  Scenario: Current-user endpoint rejects a missing bearer token
    When I request the current user without a bearer token
    Then the API status code should be 401

  Scenario: Login, access profile, refresh token, and logout
    When I log in with the QA Automation Labs demo credentials
    Then the API status code should be 200
    And the login response should match the expected JSON
    When I request the current user with the access token
    Then the API status code should be 200
    And the current-user response should identify the demo account
    When I refresh the authentication token
    Then the API status code should be 200
    And the refresh response should include a new access token
    When I request the current user with the access token
    Then the API status code should be 200
    And the current-user response should identify the demo account
    When I log out with the access token
    Then the API status code should be 200
