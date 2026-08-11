package com.FinalIteration.Backend.service;

import java.util.ArrayList;
import java.util.List;

import com.FinalIteration.Backend.Model.LifeList;
import com.FinalIteration.Backend.Model.LifeListEntry;
import com.FinalIteration.Backend.Model.User;
import com.FinalIteration.Backend.Repository.LifeListRepository;

public class LifeListService {

    private final LifeListRepository lifeListRepository;

    public LifeListService(LifeListRepository lifeListRepository) {
        this.lifeListRepository = lifeListRepository;
    }

    public LifeList getLifeListByUserID(User user) {
        return lifeListRepository.getLifeListByUserID(user).orElse(null);
    }

    //Get all life list entries for given life list
<<<<<<< HEAD
    public List<LifeListEntry> getAllLifeListEntries(User user) {
        LifeList lifeList = getLifeListByUserID(user);
        return new ArrayList<>();
=======
    public List<LifeListEntry> getAllLifeListEntries(User user)
    {LifeList lifeList = getLifeListByUserID(user);

    return null;
>>>>>>> a8177f52aa18fbbe898ba066fbe7f1bd55afbda1
    }
}
