package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.FriendRequest;
import com.finaliteration.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FriendRequestRepository extends JpaRepository<FriendRequest, Integer> {

    List<FriendRequest> findByReceiverAndStatus(User receiver, String status);

    List<FriendRequest> findBySenderAndStatus(User sender, String status);

    Optional<FriendRequest> findBySenderAndReceiver(User sender, User receiver);

    Optional<FriendRequest> findBySenderAndReceiverAndStatus(User sender, User receiver, String status);

    List<FriendRequest> findBySender_UserIdOrReceiver_UserId(Integer senderUserId, Integer receiverUserId);
}
