-- =====================================================================
-- dummy_data.sql
-- Dummy/seed data for the MadibazWild database.
--
-- Scope:
--   * Populates every table EXCEPT systemuser and Species (already populated).
--   * All user-related rows reference existing userIDs 1, 2, 3, 4.
--   * Species references use seeded speciesIDs 1, 2, 3 (African clawed frog,
--     Eastern leopard toad, Spotted thick-toed gecko).
--   * animalgroup references use seeded IDs 1-4 (Mammals/Birds/Reptiles/Amphibians).
--   * At least 5 rows per table.
--
-- Ordering:
--   Statements are topologically ordered so foreign-key constraints are never
--   violated: parent/independent tables first, dependent and composite-key
--   join tables last. Explicit primary keys are supplied for tables whose IDs
--   are referenced later, so downstream FKs line up deterministically.
--
-- Run:
--   mysql -u root -p madibazwildv3 < databaseFiles/dummy_data.sql
-- =====================================================================

-- ---------------------------------------------------------------------
-- TIER 1: independent tables (only reference pre-populated data)
-- ---------------------------------------------------------------------

-- chatgroup (chatAdminUserID -> systemuser, nullable)
INSERT INTO chatgroup (roomID, chatAdminUserID, publicStatus, createdDate, groupName, groupInfo, descr) VALUES
  (1, 1, 'public',  '2026-01-05', 'Frog Spotters',      'Group for frog and toad enthusiasts',      'We track amphibian sightings around the Bay.'),
  (2, 2, 'public',  '2026-01-08', 'Bird Watchers',      'Casual birding community',                  'Share your best bird photos and sightings.'),
  (3, 3, 'private', '2026-01-10', 'Reptile Rangers',    'Private group for reptile research',         'Snakes, lizards, tortoises and more.'),
  (4, 4, 'public',  '2026-01-12', 'Campus Naturalists', 'Everything wildlife on campus',             'Open to all students and staff.'),
  (5, 1, 'private', '2026-01-15', 'Weekend Trailers',   'Weekend hiking and wildlife outings',       'Plan trips and log what we find.');

-- Badge (animalID -> animalgroup, nullable; criteriaType enum stored as STRING)
INSERT INTO Badge (badgeID, badgeName, badgeDescription, badgeImgType, criteriaType, animalID, requiredCount, earnedMessage) VALUES
  (1, 'First Sighting',   'Log your very first sighting',           'png', 'SIGHTING_COUNT',     NULL, 1,  'You logged your first sighting!'),
  (2, 'Frog Finder',      'Spot 5 amphibians',                      'png', 'SIGHTING_COUNT',     4,    5,  'You are a true frog finder!'),
  (3, 'Bird Brain',       'Spot 10 birds',                          'png', 'SIGHTING_COUNT',     2,    10, 'Your birding skills are soaring!'),
  (4, 'Reptile Expert',   'Spot 10 reptiles',                       'png', 'SIGHTING_COUNT',     3,    10, 'Reptile expert unlocked!'),
  (5, 'Quiz Champion',    'Win a challenge quiz',                   'png', 'QUIZ_CHALLENGE_WIN', NULL, 1,  'Congratulations, quiz champion!');

-- quiz (createdBy -> systemuser NOT NULL; composite PK quizID + typeID; typeID ORDINAL: CASUAL=0, CHALLENGE=1)
INSERT INTO quiz (quizID, typeID, title, description, numberOfQuestions, openingDate, closingDate, createdBy) VALUES
  (1, 0, 'Amphibians 101',      'A casual quiz about frogs and toads',    3, '2026-02-01 08:00:00', '2026-02-28 23:59:00', 1),
  (2, 0, 'Birds of the Bay',    'Casual quiz on local birds',             3, '2026-02-01 08:00:00', '2026-02-28 23:59:00', 2),
  (3, 0, 'Reptile Basics',      'Casual quiz on reptiles',                3, '2026-02-05 08:00:00', '2026-03-05 23:59:00', 3),
  (4, 1, 'Weekly Challenge',    'Challenge quiz across all species',      3, '2026-02-10 08:00:00', '2026-02-12 23:59:00', 1),
  (5, 1, 'Grand Wildlife Cup',  'Monthly challenge quiz',                 3, '2026-03-01 08:00:00', '2026-03-03 23:59:00', 4);

-- question (speciesID -> Species NOT NULL)
INSERT INTO question (questionID, speciesID, questionText) VALUES
  (1, 1, 'What family does the African clawed frog belong to?'),
  (2, 1, 'Where does the African clawed frog mostly live?'),
  (3, 2, 'What is another name situation for the Eastern leopard toad group?'),
  (4, 3, 'When is the Spotted thick-toed gecko most active?'),
  (5, 3, 'What is a key identifying feature of the Spotted thick-toed gecko?');

-- lifelist (userID -> systemuser NOT NULL)
INSERT INTO lifelist (listID, userID) VALUES
  (1, 1),
  (2, 2),
  (3, 3),
  (4, 4),
  (5, 1);

-- FriendRequest (senderID, receiverID -> systemuser NOT NULL)
INSERT INTO FriendRequest (requestID, senderID, receiverID, status) VALUES
  (1, 1, 2, 'ACCEPTED'),
  (2, 1, 3, 'PENDING'),
  (3, 2, 3, 'ACCEPTED'),
  (4, 4, 1, 'PENDING'),
  (5, 3, 4, 'DECLINED');

-- GroupMembership (roomID, userID are logical refs; both NOT NULL)
INSERT INTO GroupMembership (membershipID, roomID, userID, joinedDate, memberStatus) VALUES
  (1, 1, 1, '2026-01-05 09:00:00', 'ADMIN'),
  (2, 1, 2, '2026-01-06 10:30:00', 'MEMBER'),
  (3, 2, 2, '2026-01-08 11:00:00', 'ADMIN'),
  (4, 3, 3, '2026-01-10 12:15:00', 'ADMIN'),
  (5, 4, 4, '2026-01-12 14:45:00', 'ADMIN');

-- FriendList (user1ID, user2ID logical refs to systemuser; composite PK)
INSERT INTO FriendList (user1ID, user2ID) VALUES
  (1, 2),
  (1, 3),
  (2, 3),
  (2, 4),
  (3, 4);

-- ---------------------------------------------------------------------
-- TIER 2: tables depending on Tier 1
-- ---------------------------------------------------------------------

-- Activity (roomID -> chatgroup, nullable)
INSERT INTO Activity (activityID, roomID, title, aDescription, location, activityDate, activityTime, visibility) VALUES
  (1, 1, 'Frog Pond Walk',       'Evening walk to spot amphibians',    'Settlers Park Pond',     '2026-03-10', '18:00:00', 'public'),
  (2, 2, 'Dawn Bird Count',      'Early morning birding session',      'Baakens Valley',         '2026-03-12', '06:00:00', 'public'),
  (3, 3, 'Reptile Rock Survey',  'Survey of rocky outcrops',           'Schoenmakerskop',        '2026-03-15', '10:00:00', 'private'),
  (4, 4, 'Campus Wildlife Tour', 'Guided tour of campus wildlife',     'University Campus',      '2026-03-18', '09:30:00', 'public'),
  (5, NULL, 'Solo Night Hike',   'Independent night wildlife hike',    'Sardinia Bay',           '2026-03-20', '19:30:00', 'private');

-- casualquiz (quizID = existing quiz.quizID with typeID=0)
INSERT INTO casualquiz (quizID, typeID, averageResult) VALUES
  (1, 0, 70),
  (2, 0, 65),
  (3, 0, 80),
  (4, 0, 55),
  (5, 0, 60);

-- challengequiz (quizID = existing quiz.quizID with typeID=1; winnerUserID -> systemuser)
INSERT INTO challengequiz (quizID, typeID, attempted, winnerUserID, winnerDetermined) VALUES
  (4, 1, 1, 1,    1),
  (5, 1, 1, 4,    1),
  (1, 1, 0, NULL, 0),
  (2, 1, 1, 2,    1),
  (3, 1, 0, NULL, 0);

-- Message (roomID -> chatgroup, userID -> systemuser; both nullable)
INSERT INTO Message (messageID, roomID, userID, messageText, messageDate, messageTime) VALUES
  (1, 1, 1, 'Welcome everyone to Frog Spotters!',        '2026-01-05', '09:05:00'),
  (2, 1, 2, 'Saw a clawed frog at the pond today.',       '2026-01-06', '17:20:00'),
  (3, 2, 2, 'Great birding weather this morning.',        '2026-01-08', '06:45:00'),
  (4, 3, 3, 'Found a gecko under a rock near the cliffs.', '2026-01-10', '12:30:00'),
  (5, 4, 4, 'Campus tour is on for Saturday.',            '2026-01-12', '15:00:00');

-- identificationgoal (userID -> systemuser NOT NULL; animalID -> animalgroup, nullable)
INSERT INTO identificationgoal (identificationID, userID, animalID, goalName, goalDescription, goalNum, createdDate) VALUES
  (1, 1, 4, 'Amphibian Hunt',   'Identify 5 different amphibians',  5,  '2026-01-20'),
  (2, 2, 2, 'Bird Big Year',    'Identify 20 bird species',         20, '2026-01-21'),
  (3, 3, 3, 'Reptile Quest',    'Identify 10 reptiles',             10, '2026-01-22'),
  (4, 4, 1, 'Mammal Mission',   'Identify 8 mammals',               8,  '2026-01-23'),
  (5, 1, NULL, 'All Rounder',   'Identify 15 species of any type',  15, '2026-01-24');

-- animalfact (speciesID -> Species NOT NULL)
INSERT INTO animalfact (factID, speciesID, factDescription) VALUES
  (1, 1, 'The African clawed frog has no tongue and no visible ears.'),
  (2, 1, 'It can survive long dry periods by burrowing into mud.'),
  (3, 2, 'The Eastern leopard toad gathers at breeding pans after rain.'),
  (4, 3, 'The Spotted thick-toed gecko is mostly active at night.'),
  (5, 3, 'It often shelters under rocks and inside buildings by day.');

-- speciesphoto (speciesID -> Species NOT NULL; picture blob nullable)
INSERT INTO speciesphoto (photoID, speciesID, picture) VALUES
  (1, 1, NULL),
  (2, 1, NULL),
  (3, 2, NULL),
  (4, 3, NULL),
  (5, 3, NULL);

-- questionimage (questionID = existing question.questionID; imageData NOT NULL)
INSERT INTO questionimage (questionID, imageData, imageType) VALUES
  (1, UNHEX(''), 'png'),
  (2, UNHEX(''), 'png'),
  (3, UNHEX(''), 'png'),
  (4, UNHEX(''), 'png'),
  (5, UNHEX(''), 'png');

-- quizoption (questionID -> question NOT NULL)
INSERT INTO quizoption (optionID, questionID, optionText, isCorrect) VALUES
  (1, 1, 'Pipidae',       1),
  (2, 1, 'Bufonidae',     0),
  (3, 2, 'In water',      1),
  (4, 2, 'In trees',      0),
  (5, 4, 'At night',      1);

-- quizattempt (userID -> systemuser NOT NULL; quizID/typeID plain values referencing quiz)
INSERT INTO quizattempt (attemptID, userID, quizID, typeID, result, submittedAt) VALUES
  (1, 1, 1, 0, 2, '2026-02-02 10:00:00'),
  (2, 2, 2, 0, 3, '2026-02-03 11:30:00'),
  (3, 3, 3, 0, 1, '2026-02-06 09:15:00'),
  (4, 1, 4, 1, 3, '2026-02-10 08:30:00'),
  (5, 4, 5, 1, 2, '2026-03-01 09:00:00');

-- ---------------------------------------------------------------------
-- TIER 3: join / composite-key tables depending on Tier 2
-- ---------------------------------------------------------------------

-- Notification (senderUserID, recipientUserID -> systemuser NOT NULL; activityID -> Activity, roomID -> chatgroup, both nullable)
INSERT INTO Notification (notificationID, senderUserID, recipientUserID, activityID, roomID, nDescription, timeToSend, dateToSend, nType) VALUES
  (1, 1, 2, 1,    1,    'user1 invited you to Frog Pond Walk',    '08:00:00', '2026-03-01', 'ACTIVITY_INVITE'),
  (2, 2, 3, 2,    2,    'user2 invited you to Dawn Bird Count',   '08:15:00', '2026-03-02', 'ACTIVITY_INVITE'),
  (3, 1, 3, NULL, 1,    'user1 sent you a friend request',        '09:00:00', '2026-03-02', 'FRIEND_REQUEST'),
  (4, 4, 1, NULL, 4,    'user4 added you to Campus Naturalists',  '14:45:00', '2026-03-03', 'GROUP_INVITE'),
  (5, 3, 4, 3,    3,    'user3 invited you to Reptile Rock Survey','10:00:00', '2026-03-04', 'ACTIVITY_INVITE');

-- activitymember (userID + activityID composite PK; isAdmin NOT NULL)
INSERT INTO activitymember (userID, activityID, isAdmin) VALUES
  (1, 1, 1),
  (2, 1, 0),
  (2, 2, 1),
  (3, 3, 1),
  (4, 4, 1);

-- BadgeEarned (badgeID + userID composite PK; dateEarned NOT NULL; seen NOT NULL)
INSERT INTO BadgeEarned (badgeID, userID, dateEarned, seen) VALUES
  (1, 1, '2026-01-25', 1),
  (1, 2, '2026-01-26', 0),
  (2, 1, '2026-02-01', 0),
  (3, 2, '2026-02-05', 1),
  (5, 4, '2026-03-03', 0);

-- quizquestion (quizID + typeID + questionID composite PK; references quiz and question)
INSERT INTO quizquestion (quizID, typeID, questionID) VALUES
  (1, 0, 1),
  (1, 0, 2),
  (2, 0, 3),
  (3, 0, 4),
  (3, 0, 5);

-- sighting (speciesID -> Species NOT NULL, listID -> lifelist NOT NULL; picture blob nullable)
INSERT INTO sighting (sightingID, speciesID, listID, location, sightingDate, picture) VALUES
  (1, 1, 1, 'Settlers Park Pond',  '2026-02-10', NULL),
  (2, 2, 1, 'Baakens Valley',      '2026-02-12', NULL),
  (3, 3, 2, 'Schoenmakerskop',     '2026-02-15', NULL),
  (4, 1, 3, 'Sardinia Bay',        '2026-02-18', NULL),
  (5, 3, 4, 'University Campus',    '2026-02-20', NULL);

-- UserNotification (userID + notificationID composite PK; links recipient to notification)
INSERT INTO UserNotification (userID, notificationID) VALUES
  (2, 1),
  (3, 2),
  (3, 3),
  (1, 4),
  (4, 5);
