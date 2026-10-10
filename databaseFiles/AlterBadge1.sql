Use madibazwild;
ALTER TABLE badge
    ADD COLUMN criteriaType VARCHAR(30) NOT NULL,
    ADD COLUMN animalID INT NULL,
    ADD COLUMN requiredCount INT NULL;

