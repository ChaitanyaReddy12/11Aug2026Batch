Feature:  Page object model

Background: common steps
Given I launch the orangeHRM application

@regression
Scenario: Verify Login functionality for the orangeHRM application
Then I verify Login functionality for the orangeHRM application

@regression
Scenario: Verify Login and logout functionality
Then I verify Login functionality for the orangeHRM application
And I logout

@regression
Scenario: Verify forgot yoiur password functionality
Then I verify forgot yoiur password functionality

@regression
Scenario: Verify admin page
Then I verify Login functionality for the orangeHRM application
And I enter username in the admin page