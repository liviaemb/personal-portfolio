Feature: Multilingual navigation
  Visitors can navigate the seven homepage sections in every supported language.

  Scenario: English homepage navigation
    Given I open the "en" homepage
    Then seven section links are present
    When I navigate to section "contact"
    Then section "contact" is visible
    And the page has no horizontal overflow

  Scenario: Brazilian Portuguese homepage navigation
    Given I open the "pt-BR" homepage
    Then seven section links are present
    When I navigate to section "work"
    Then section "work" is visible
    And the page has no horizontal overflow

  Scenario: Spanish homepage navigation
    Given I open the "es" homepage
    Then seven section links are present
    When I navigate to section "experience"
    Then section "experience" is visible
    And the page has no horizontal overflow

  Scenario: French homepage navigation
    Given I open the "fr" homepage
    Then seven section links are present
    When I navigate to section "about"
    Then section "about" is visible
    And the page has no horizontal overflow

  Scenario: Switch languages while preserving the current section
    Given I open the "en" homepage at section "contact"
    When I choose language "fr"
    Then the URL is "/fr#contact"
    And section "contact" is visible
