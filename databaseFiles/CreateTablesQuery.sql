USE MadibazWild;

CREATE table SystemUser
(userID Int auto_increment primary key,
username VARCHAR (50) NOT NULL,
userPassword VARCHAR (50) NOT NULL,
email VARCHAR (50) NOT NULL,
userRole varchar (10) NOT NULL,
userIcon longblob,
userBio varchar (1000));

Create table AnimalGroup
(animalID Int auto_increment primary key,
anName VARCHAR (50) NOT NULL,
anDescription VARCHAR (1000) NOT NULL);

Create table Species
(
  speciesID Int auto_increment primary key,
  animalID int NOT NULL,
  scientificName VARCHAR(50) NOT NULL,
  commonName VARCHAR(50) NOT NULL,
  IUCNStatus VARCHAR(50) NOT NULL,
  rangeMap longblob,
  animalType VARCHAR(50) NOT NULL,
  generalInfo VARCHAR(1000) NOT NULL,
  size VARCHAR(500) NOT NULL,
  voice VARCHAR(500) NOT NULL,
  diet VARCHAR(1000) NOT NULL,
  habitat VARCHAR(1000) NOT NULL,
  generalHabits VARCHAR(3000) NOT NULL,
  identifyingFeatures VARCHAR(2000) NOT NULL,
  breeding VARCHAR(2000) NOT NULL,
  similarSpecies VARCHAR(200) NOT NULL,
  rangeDesc VARCHAR(3000) NOT NULL,
  foreign key (animalID) References AnimalGroup(animalID)
);

 Create table SpeciesPhoto
 (photoID Int auto_increment primary key,
  speciesID Int NOT NULL,
  picture longblob,
  Foreign key (speciesID) References Species(speciesID)
 );

 Create table LifeList
 (listID Int auto_increment primary key,
  userID int NOT NULL,
 foreign key (userID) references SystemUser(userID));

 CREATE table AnimalFact
(factID INT auto_increment primary key,
factDescription VarChar(1000) NOT NULL,
speciesID INT NOT NULL,
FOREIGN KEY (speciesID) REFERENCES Species(speciesID)
);

Create table Sighting
(sightingID Int auto_increment primary key,
speciesID int NOT NULL,
listID int NOT NULL,
location VARCHAR (50) NOT NULL,
sightingDate date NOT NULL,
picture longblob,
foreign key (speciesID) references Species(speciesID),
foreign key (listID) references LifeList(listID)
);

create table ChatGroup
(roomID int auto_increment primary key,
chatAdminUserID int (50),
publicStatus varchar (20),
createdDate date,
groupName varchar (50),
groupIcon longblob,
foreign key (chatAdminUserID) references SystemUser(userID),
groupInfo varchar (1000),
descr varchar (1000)
);
-- created to record chat group membership
CREATE TABLE GroupMembership (
    membershipID INT AUTO_INCREMENT PRIMARY KEY,
    roomID INT NOT NULL,
    userID INT NOT NULL,
    joinedDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    memberStatus VARCHAR(20) DEFAULT 'active',
    FOREIGN KEY (roomID) REFERENCES ChatGroup(roomID),
    FOREIGN KEY (userID) REFERENCES SystemUser(userID),
    UNIQUE KEY unique_membership (roomID, userID)
);

CREATE TABLE Activity
(activityID INT auto_increment primary key,
roomID INT ,
title VARCHAR (50) NOT NULL,
aDescription VARCHAR (1000),
location VARCHAR (100) NOT NULL,
activityDate DATE NOT NULL,
activityTime TIME NOT NULL,
visibility VARCHAR(7) NOT NULL,
foreign key (roomID) References ChatGroup(roomID)
);

CREATE TABLE Notification
(notificationID INT auto_increment primary key,
 senderUserID int NOT NULL,
 recipientUserID int NOT NULL,
 roomID INT NOT NULL,
 nDescription VarChar (1000) NOT NULL,
 timeToSend time NOT NULL,
 dateToSend date NOT NULL,
 nType VARCHAR(50) NOT NULL,
 Foreign Key (senderUserID) references SystemUser(userID),
 Foreign Key (recipientUserID) references SystemUser(userID),
 Foreign Key (roomID) references ChatGroup(roomID)
 );




 create table FriendList
(user1ID int NOT NULL,
user2ID int NOT NULL,
Primary key (user1ID, user2ID),
foreign key (user1ID) references SystemUser(userId),
foreign key (user2ID) references SystemUser(userId)
);

CREATE table Question
(questionID INT auto_increment primary key,
speciesID INT NOT NULL,
questionText VarChar(1000) NOT NULL,
FOREIGN KEY (speciesID) REFERENCES Species(speciesID)
);

CREATE TABLE ActivityMember(
userID INT NOT NULL,
activityID INT NOT NULL,
isAdmin Boolean NOT NULL DEFAULT FALSE,
PRIMARY KEY(userID, activityID),
foreign key (userID) references SystemUser(userID),
foreign key (activityID) references Activity(activityID)
);

CREATE table QuizOption
(optionID INT auto_increment primary key,
questionID INT NOT NULL,
optionText VarChar(1000) NOT NULL,
isCorrect BOOLEAN NOT NULL DEFAULT FALSE,
FOREIGN KEY (questionID) REFERENCES Question(questionID)
);

CREATE TABLE Badge(
badgeID INT auto_increment primary key,
badgeName VARCHAR(50) NOT NULL,
badgeDescription VARCHAR(100) NOT NULL,
badgeImg longblob,
badgeImgType VARCHAR(50),
criteriaType VARCHAR(30) NOT NULL,
animalID INT NULL,
requiredCount INT NULL,
earnedMessage VARCHAR(255) NOT NULL,
FOREIGN KEY (animalID) REFERENCES AnimalGroup(animalID)
);

CREATE TABLE BadgeEarned(
badgeID INT NOT NULL,
userID INT NOT NULL,
dateEarned DATE NOT NULL,
Primary Key(badgeID, userID),
foreign key (badgeID) References Badge(badgeID),
foreign key (userID) references SystemUser(userID)
);

create table IdentificationGoal
(identificationID INT auto_increment primary key,
goalNum int NOT NULL,
goalName varchar(100) NOT NULL,
goalDescription varchar(1000),
userID int,
animalID int,
foreign key (userID) references SystemUser(userId),
foreign key (animalID) references AnimalGroup(animalID)
);

Create table Quiz
(quizID Int,
 typeID Int,
 Primary Key (quizID, typeID),
 title VARCHAR(200) NOT NULL,
 description VARCHAR(1000),
 numberOfQuestions Int,
 openingDate datetime NOT NULL DEFAULT '2026-01-01 00:00:00',
 closingDate datetime NOT NULL DEFAULT '2026-01-01 00:00:00',
 createdBy Int NOT NULL DEFAULT 1);

Create table ChallengeQuiz
(quizID INT NOT NULL,
Primary Key (quizID),
attempted BOOLEAN NOT NULL DEFAULT FALSE,
FOREIGN KEY (quizID) REFERENCES Quiz(quizID)
);

Create table CasualQuiz(
quizID INT PRIMARY KEY NOT NULL,
averageResult INT NOT NULL,
typeID INT,
FOREIGN KEY (quizID) REFERENCES Quiz(quizID),
);

Create Table UserNotification
(userID Int primary key,
notificationID int NOT NULL,
Foreign key (userID) References SystemUser(userID),
Foreign key (notificationID) References Notification(notificationID)
 );

Create table QuizQuestion 
(quizID INT,
questionID INT,
typeID INT,
quizQuestionID INT auto_increment,
Primary Key(quizQuestionID),
FOREIGN KEY (quizID) REFERENCES Quiz(quizID),
FOREIGN KEY (questionID) REFERENCES Question(questionID),
);

create table Message
(messageID int auto_increment primary key,
roomID int,
userID int,
messageText varchar (1000),
messageDate date,
messageTime time,
foreign key (roomID) references ChatGroup(roomID),
foreign key (userID) references SystemUser(userID)
);

Create table QuizAttempt
(attemptID INT auto_increment PRIMARY KEY,
userID INT NOT NULL,
quizID INT NOT NULL,
result INT NOT NULL,
FOREIGN KEY (userID) REFERENCES SystemUser(userID),
FOREIGN KEY (quizID) REFERENCES Quiz(quizID)
);
