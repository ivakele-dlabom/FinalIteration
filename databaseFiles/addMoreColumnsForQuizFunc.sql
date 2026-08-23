SET SQL_SAFE_UPDATES = 0;

ALTER TABLE casualquiz ADD COLUMN typeID INT;
UPDATE casualquiz cq JOIN quiz q ON cq.quizID = q.quizID SET cq.typeID = q.typeID;

ALTER TABLE challengequiz ADD COLUMN typeID INT;
UPDATE challengequiz chq JOIN quiz q ON chq.quizID = q.quizID SET chq.typeID = q.typeID;

ALTER TABLE quizattempt ADD COLUMN typeID INT;
UPDATE quizattempt qa JOIN quiz q ON qa.quizID = q.quizID SET qa.typeID = q.typeID;


ALTER TABLE casualquiz DROP FOREIGN KEY casualquiz_ibfk_1;
ALTER TABLE challengequiz DROP FOREIGN KEY challengequiz_ibfk_1;
ALTER TABLE quizattempt DROP FOREIGN KEY quizattempt_ibfk_2;


DROP TABLE IF EXISTS quiz_attempt_answers;
DROP TABLE IF EXISTS quiz_question_incorrect_answers;
DROP TABLE IF EXISTS quiz_attempt;
DROP TABLE IF EXISTS quiz_question;


ALTER TABLE quiz DROP PRIMARY KEY;
ALTER TABLE quiz ADD PRIMARY KEY (quizID, typeID);


ALTER TABLE quiz MODIFY quizID INT NOT NULL AUTO_INCREMENT;


ALTER TABLE casualquiz
    ADD CONSTRAINT casualquiz_ibfk_1 FOREIGN KEY (quizID, typeID) REFERENCES quiz(quizID, typeID);

ALTER TABLE challengequiz
    ADD CONSTRAINT challengequiz_ibfk_1 FOREIGN KEY (quizID, typeID) REFERENCES quiz(quizID, typeID);

ALTER TABLE quizattempt
    ADD CONSTRAINT quizattempt_ibfk_2 FOREIGN KEY (quizID, typeID) REFERENCES quiz(quizID, typeID);


ALTER TABLE casualquiz ADD CONSTRAINT chk_casual_type CHECK (typeID = 0);
ALTER TABLE challengequiz ADD CONSTRAINT chk_challenge_type CHECK (typeID = 1);


ALTER TABLE quiz DROP COLUMN quizType;

ALTER TABLE casualquiz MODIFY averageResult INT NULL;