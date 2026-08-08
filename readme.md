### Final Iteration

animal api: https://api-ninjas.com/api/animals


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
