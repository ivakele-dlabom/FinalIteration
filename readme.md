### Final Iteration

animal api: https://api-ninjas.com/api/animals

# TODO
# 1. Profile storage
- how do we store profile pictures

# To Do before the formal Review
## We should try to have these finished by this Tuesday to allow time to test the UI.
## FSSB updates
- Update flow of events for use cases and respond to any feedback (update Ui, missing database content etc.)
- Update landing page to add a navigation for new identification goals (Update frontend too)
- Update database diagrams
- Update database attribute lists

## Frontend
- Make sure all UI created is up to date with what is in the FSSB if you made any changes
- NB: Add error prevention and user feedback where possible.

## Backend
- Make sure backend functionality for all relevant use cases are created and working correctly
- Make sure All CRUD functions successfully update the database

# Environment Variables

## Backend
- Go to intellij and open the Backend project
- Next to the run button, click the dropdown with BackendApplication and click Edit Configurations 
- In the modal open, click modify options and look for Environment Variables and click it* 
- In the modal the input field for Environment Variables with appear 
- Copy this string and paste it in the field: 

     - Note, correct the DB_URL, DB_USERNAME, DB_PASSWORD to your own db credentials
        DB_URL=jdbc:mysql://localhost:3306/MadibazWild;DB_USERNAME=root;DB_PASSWORD=password;JWT_SECRET=pUHZHEeqt0DBnTuS4V9AoozGfmutKFC59ZW4p6effTJ;JWT_EXPIRATION=86400000
         
 - Now click apply and ok in the modal to load the env var.
