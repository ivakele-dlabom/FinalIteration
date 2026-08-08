package com.FinalIteration.Backend.Service;

import com.FinalIteration.Backend.Repository.AnimalGroupRepository;
import com.FinalIteration.Backend.Model.AnimalGroup;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnimalGroupService {

    private final AnimalGroupRepository animalGroupRepository;

    public AnimalGroupService(AnimalGroupRepository animalGroupRepository) {
        this.animalGroupRepository = animalGroupRepository;
    }

    //Return database list
    public List<AnimalGroup> getAllAnimalGroups(){
        return animalGroupRepository.findAll();
    }

    //Find by wanted ID
    public AnimalGroup findById(int id){
        return animalGroupRepository.findById(id).orElse(null);
    }

    //Find by group name
    public AnimalGroup findByName(String name){
        return animalGroupRepository.findByAnName(name).orElseThrow();
    }
}
