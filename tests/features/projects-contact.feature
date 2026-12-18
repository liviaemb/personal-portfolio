Feature: Projects and direct contact
  Public project pages and professional links remain usable.

  Scenario: OURTRIP case study
    Given I open page "/en/projects/ourtrip"
    Then the page heading is "OURTRIP"
    And the page has no horizontal overflow

  Scenario: Upcoming project placeholder
    Given I open page "/en/projects/ai-powered-testing"
    Then the page contains "Under construction"
    And the page has no horizontal overflow

  Scenario: Unknown project is not found
    Given I request page "/en/projects/nonexistent-project"
    Then the response status is 404

  Scenario: LinkedIn and GitHub open safely
    Given I open the "en" homepage at section "contact"
    Then contact has two external links
    And the page has no horizontal overflow

  Scenario: Capgemini client expands with keyboard
    Given I open the "en" homepage at section "experience"
    When I expand the first experience disclosure with keyboard
    Then the first experience description is visible

  Scenario: Mobile navigation menu is accessible
    Given I open the "en" homepage
    Then the navigation is accessible for the viewport
