package com.finaliteration.backend.service;

import com.finaliteration.backend.model.FriendList;
import com.finaliteration.backend.model.FriendRequest;
import com.finaliteration.backend.model.Notification;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.model.UserNotification;
import com.finaliteration.backend.repository.FriendListRepository;
import com.finaliteration.backend.repository.FriendRequestRepository;
import com.finaliteration.backend.repository.NotificationRepository;
import com.finaliteration.backend.repository.UserNotificationRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FriendService {

    private final FriendRequestRepository friendRequestRepository;
    private final FriendListRepository friendListRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;

    public FriendRequest sendFriendRequest(String senderEmail, String receiverEmail) {
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        User receiver = userRepository.findByEmail(receiverEmail)
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        // Only block if there's already an active (pending) request. A previously
        // declined request should not permanently prevent sending a new one.
        if (friendRequestRepository.findBySenderAndReceiverAndStatus(sender, receiver, "PENDING").isPresent()) {
            throw new RuntimeException("Friend request already sent");
        }

        // Reuse any existing (e.g. declined) row between this pair so we don't
        // accumulate stale duplicates; otherwise create a fresh request.
        FriendRequest request = friendRequestRepository.findBySenderAndReceiver(sender, receiver)
                .orElseGet(() -> FriendRequest.builder()
                        .sender(sender)
                        .receiver(receiver)
                        .build());
        request.setStatus("PENDING");

        FriendRequest savedRequest = friendRequestRepository.save(request);

        // Notify the receiver so the request shows up in their notification bell.
        Notification notification = Notification.builder()
                .sender(sender)
                .recipient(receiver)
                .description(sender.getUsername() + " sent you a friend request")
                .timeToSend(LocalTime.now())
                .dateToSend(LocalDate.now())
                .type("FRIEND_REQUEST")
                .build();
        Notification savedNotification = notificationRepository.save(notification);

        UserNotification userNotification = UserNotification.builder()
                .userId(receiver.getUserId())
                .notificationId(savedNotification.getNotificationId())
                .build();
        userNotificationRepository.save(userNotification);

        return savedRequest;
    }

    public void acceptFriendRequest(Integer requestId) {
        FriendRequest request = friendRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Friend request not found"));

        request.setStatus("ACCEPTED");
        friendRequestRepository.save(request);

        // Add to FriendList
        FriendList friendship = FriendList.builder()
                .user1Id(request.getSender().getUserId())
                .user2Id(request.getReceiver().getUserId())
                .build();

        friendListRepository.save(friendship);
    }

    public void declineFriendRequest(Integer requestId) {
        FriendRequest request = friendRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Friend request not found"));

        request.setStatus("DECLINED");
        friendRequestRepository.save(request);
    }

    public List<FriendRequest> getPendingRequests(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return friendRequestRepository.findByReceiverAndStatus(user, "PENDING");
    }

    public List<FriendList> getFriends(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return friendListRepository.findByUser1IdOrUser2Id(user.getUserId(), user.getUserId());
    }

    public boolean areFriends(String email1, String email2) {
        User user1 = userRepository.findByEmail(email1)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email1));
        User user2 = userRepository.findByEmail(email2)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email2));

        Integer id1 = user1.getUserId();
        Integer id2 = user2.getUserId();

        return friendListRepository.findByUser1IdOrUser2Id(id1, id1).stream()
                .anyMatch(f -> f.getUser1Id().equals(id2) || f.getUser2Id().equals(id2));
    }
    public List<User> getFriendUsers(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<FriendList> friendships = friendListRepository.findByUser1IdOrUser2Id(user.getUserId(), user.getUserId());

        return friendships.stream()
                .map(f -> f.getUser1Id().equals(user.getUserId()) ? f.getUser2Id() : f.getUser1Id())
                .map(friendId -> userRepository.findById(friendId)
                        .orElseThrow(() -> new RuntimeException("Friend user not found")))
                .toList();
    }
}
