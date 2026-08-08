package com.FinalIteration.Backend.Repository;

import com.FinalIteration.Backend.Model.LifeList;
import com.FinalIteration.Backend.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LifeListRepository  extends JpaRepository<LifeList,Integer> {

    Optional<LifeList> getLifeListByUserID(User userID);
}
