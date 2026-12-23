@automation-exercise @test-case-13
Feature: Test Case 13 - Verify Product quantity in Cart
  Scenario: Set product quantity to four
    Given I launch the browser
    When I navigate to url "http://automationexercise.com"
    Then verify that the home page is visible successfully
    When I click "View Product" for any product on the home page
    Then verify product detail is opened
    When I increase the quantity to 4
    And I click "Add to cart"
    And I click "View Cart"
    Then verify the product is displayed in the cart page with quantity 4
