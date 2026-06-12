Feature: e2e ecommerce validation

    Scenario: ecommerce product delivery
        Given I am on commerce page
        When I login to the application
        And I add items to the cart and checkout
        And validate the total price
        Then select the country and submit and verify success message

    @scenarioOutlineExample
    Scenario Outline: ecommerce login with multiple users
        Given I am on commerce page
        When I login to the application with "<username>" and "<password>"
        And I add items to the cart and checkout
        And validate the total price
        Then select the country and submit and verify success message

        Examples:
            | username           | password          |
            | rahulshettyacademy | Learning@830$3mK2 |
            | rahulshettyacademy | Learning@830$3mK2 |

    @dataTableExample
    Scenario Outline: ecommerce login with multiple users
        Given I am on commerce page
        When I login to the application with username and password
            | username           | password          |
            | rahulshettyacademy | Learning@830$3mK2 |
        And I add items to the cart and checkout
        And validate the total price
        Then select the country and submit and verify success message

# run tagged scenario -> 
# npx cypress run --headed --browser electron --spec "cypress/e2e/features/ecommerce.feature" --env TAGS="@dataTableExample"         