package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatGroupRepository extends JpaRepository<ChatGroup, Integer> {

    List<ChatGroup> findByChatAdmin(User chatAdmin);
    List<ChatGroup> findByPublicStatus(String publicStatus);
}
