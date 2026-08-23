USE madibazWild;
Alter table Species
Drop column spDescription,
Add generalInfo VARCHAR(1000),
Add size VARCHAR(500),
Add voice VARCHAR(500),
Add diet VARCHAR(1000),
Add habitat VARCHAR(1000),
Add generalHabits VARCHAR (3000),
Add identifyingFeatures VARCHAR(2000),
Add breeding VARCHAR (2000),
Add similarSpecies VARCHAR (200),
Add rangeDesc VARCHAR (2000);

SELECT * FROM Species;
 