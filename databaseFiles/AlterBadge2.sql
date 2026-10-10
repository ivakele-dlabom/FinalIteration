Use madibazwild;
ALTER TABLE badge
    ADD CONSTRAINT fk_badge_animalgroup
    FOREIGN KEY (animalID) REFERENCES animalgroup(animalID);