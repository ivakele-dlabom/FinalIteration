package com.FinalIteration.Backend.service;

import com.FinalIteration.Backend.Model.LifeList;
import com.FinalIteration.Backend.Model.LifeListEntry;
import com.FinalIteration.Backend.Model.User;
import com.FinalIteration.Backend.Repository.LifeListRepository;

import java.util.List;

public class LifeListService {

    private final LifeListRepository lifeListRepository;

    public LifeListService(LifeListRepository lifeListRepository) {
        this.lifeListRepository = lifeListRepository;
    }

    public LifeList getLifeListByUserID(User user) {
        return lifeListRepository.getLifeListByUserID(user).orElse(null);
    }

    //Get all life list entries for given life list
    public List<LifeListEntry> getAllLifeListEntries(User user)
    {LifeList lifeList = getLifeListByUserID(user);

    return null;
    }
}
