Feature: Accessible theme preferences
  Light is default and Dark is an explicit persistent choice.

  Scenario: Light is the default
    Given I open the "en" homepage
    Then the theme is "light"
    And the page has no horizontal overflow

  Scenario: Dark persists across refresh and locale switching
    Given I open the "en" homepage
    When I switch to dark mode
    Then the theme is "dark"
    When I refresh the page
    Then the theme is "dark"
    When I choose language "es"
    Then the theme is "dark"

  Scenario: Return to the Light theme
    Given I open the "en" homepage
    When I switch to dark mode
    When I switch to light mode
    Then the theme is "light"
