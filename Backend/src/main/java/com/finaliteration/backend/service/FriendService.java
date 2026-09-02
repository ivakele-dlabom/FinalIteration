package com.finaliteration.backend.service;

import com.finaliteration.backend.model.FriendList;
import com.finaliteration.backend.model.FriendRequest;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.FriendListRepository;
import com.finaliteration.backend.repository.FriendRequestRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FriendService {

    private final FriendRequestRepository friendRequestRepository;
    private final FriendListRepository friendListRepository;
    private final UserRepository userRepository;

    public FriendRequest sendFriendRequest(String senderEmail, String receiverEmail) {
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        User receiver = userRepository.findByEmail(receiverEmail)
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        // Check if request already exists
        if (friendRequestRepository.findBySenderAndReceiver(sender, receiver).isPresent()) {
            throw new RuntimeException("Friend request already sent");
        }

        FriendRequest request = FriendRequest.builder()
                .sender(sender)
                .receiver(receiver)
                .status("PENDING")
                .build();

        return friendRequestRepository.save(request);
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
