package com.finaliteration.backend.service;


import com.finaliteration.backend.dto.SightingRequest;
import com.finaliteration.backend.dto.SightingResponse;
import com.finaliteration.backend.exception.ResourceNotFoundException;
import com.finaliteration.backend.model.LifeList;
import com.finaliteration.backend.model.Sighting;
import com.finaliteration.backend.model.Species;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.LifeListRepository;
import com.finaliteration.backend.repository.SightingRepository;
import com.finaliteration.backend.repository.SpeciesRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor()
public class SightingService {

    private final SightingRepository sightingRepository;
    private final SpeciesRepository speciesRepository;
    private final LifeListRepository lifeListRepository;

    //Get all sightings
    @Transactional(readOnly = true)
    public List<SightingResponse> getAllSightings() {
        return sightingRepository.findAll()
                .stream()
                .map(SightingResponse::from)
                .toList();
    }

    //Get all sightings for a requested list
    @Transactional(readOnly = true)
    public List<SightingResponse> getAllSightingsByList(Integer listId)
    {if(!lifeListRepository.existsById(listId))
        throw new ResourceNotFoundException("Can't find Life list with id " + listId);

    return sightingRepository.findByListId(listId)
                .stream()
                .map(SightingResponse::from)
                .toList();
    }

    //Get all sightings for a given list that have a requested speciesID
    @Transactional(readOnly = true)
    public List<SightingResponse> getAllSightingsByListAndSpeciesID(Integer listId, Integer speciesId)
    {if(!lifeListRepository.existsById(listId))
        throw new ResourceNotFoundException("Can't find Life list with id " + listId);

     if(!speciesRepository.existsById(speciesId))
         throw new ResourceNotFoundException("Can't find Species with id " + speciesId);

     List<Sighting> allSightingsByList = sightingRepository.findByListId(listId);
     List<SightingResponse>  allSightingsByListAndSpeciesID = new ArrayList<>();

        for (Sighting sighting : allSightingsByList) {
            if (sighting.getSpeciesId().getSpeciesId().equals(speciesId))
                allSightingsByListAndSpeciesID.add(SightingResponse.from(sighting));
        }

        return allSightingsByListAndSpeciesID;
    }

    //Get a sightingBy SightingID
    @Transactional(readOnly = true)
    public SightingResponse getSightingById(Integer sightingId)
    {if(!sightingRepository.existsById(sightingId))
        throw new ResourceNotFoundException("Can't find Sighting with id " + sightingId);

    Sighting sighting = sightingRepository.getSightingById(sightingId);
    return SightingResponse.from(sighting);
    }

    @Transactional(readOnly = true)
    public byte[] getPicture(Integer sightingId) {
        Sighting sighting = getSightingEntityByID(sightingId);

        if(sighting.getPicture() == null || sighting.getPicture().length == 0)
            throw new ResourceNotFoundException("Picture is empty");

        return sighting.getPicture();
    }

    //Create new sighting
    public SightingResponse createSighting(SightingRequest sightingRequest, User curUser) throws IOException {
        if(!speciesRepository.existsById(sightingRequest.getSpeciesId()))
        {throw new IllegalArgumentException("Species id does not exist");}

        if(sightingRequest.getLocation() == null)
            {throw new IllegalArgumentException("Location cannot be empty");}

        if(sightingRequest.getSightingDate() == null)
            {throw new IllegalArgumentException("Sighting Date cannot be empty");}


        Sighting sighting = new Sighting();
        applySightingRequest(sighting,sightingRequest);

        sighting.setListId(lifeListRepository.findByUserID(curUser));

        Sighting savedSighting = sightingRepository.save(sighting);
        return SightingResponse.from(savedSighting);


//        Species species = speciesRepository.findBySpeciesId(sightingRequest.getSpeciesID())
//                .orElseThrow(() -> new ResourceNotFoundException("Species with id " + sightingRequest.getSpeciesID()));
//
//        LifeList lifeList = lifeListRepository.findById(sightingRequest.getListID())
//                .orElseThrow(() -> new ResourceNotFoundException("List with id " + sightingRequest.getListID()));
//
//        Sighting sighting = new Sighting();
//        sighting.setSpeciesId(species);
//        sighting.setListId(lifeList);
//
//         MultipartFile picture = sightingRequest.getPictureURL();
//
//        if(picture != null && !picture.isEmpty()) {
//            sighting.setPicture(picture.getBytes());
//        }
//
//        sighting.setLocation(sightingRequest.getLocation());
//        sighting.setSightingDate(sightingRequest.getSightingDate());
//
//        Sighting savedSighting = sightingRepository.save(sighting);
//        return SightingResponse.from(savedSighting);
    }

    //Todo fix
    //Update sighting Entry
    public SightingResponse updateSighting(Integer sightingId,SightingRequest sightingRequest) throws IOException {
        if(!sightingRepository.existsById(sightingId))
            throw new ResourceNotFoundException("Can't find Sighting with id " + sightingId);

        Sighting sighting = sightingRepository.getSightingById(sightingId);

        if(sightingRequest.getSpeciesId() == 0)
            throw new ResourceNotFoundException("Species ID is null");


        if(sightingRequest.getSightingDate() == null)
            throw new ResourceNotFoundException("Sighting Date is null");

        if(sightingRequest.getLocation() == null)
            throw new ResourceNotFoundException("Location info is null");

        Species species = speciesRepository.findById(sightingRequest.getSpeciesId()).
                orElseThrow(() -> new ResourceNotFoundException("Cannot find species with id " + sightingRequest.getSpeciesId()));

        sighting.setSpeciesId(species);

        sighting.setLocation(sightingRequest.getLocation());
        sighting.setSightingDate(sightingRequest.getSightingDate());

        // Photo is optional. Only replace the existing picture when a new one is uploaded.
        if(sightingRequest.getPictureURL() != null && !sightingRequest.getPictureURL().isEmpty()) {
            sighting.setPicture(sightingRequest.getPictureURL().getBytes());
        }

        Sighting savedSighting = sightingRepository.save(sighting);
        return SightingResponse.from(savedSighting);
    }

    private void applySightingRequest(Sighting newSighting, SightingRequest request) throws IOException {
        newSighting.setLocation(request.getLocation());
        newSighting.setSightingDate(request.getSightingDate());

        if(speciesRepository.existsById(request.getSpeciesId()))
        {newSighting.setSpeciesId(speciesRepository.findById(request.getSpeciesId()).get());}
        else
        {throw new IllegalArgumentException("Species with id " + request.getSpeciesId() + " not found");}

        if(request.getPictureURL() != null && !request.getPictureURL().isEmpty()) {
            newSighting.setPicture(request.getPictureURL().getBytes());
        }
    }

    //Delete sighting entry
    public void deleteSighting(Integer sightingId) {
        Sighting sighting = getSightingEntityByID(sightingId);

        sightingRepository.delete(sighting);
    }

    //Get as Sighting not SightingResponse
    private Sighting getSightingEntityByID(Integer sightingId) {
        return sightingRepository.findById(sightingId)
                .orElseThrow(() -> new ResourceNotFoundException("Sighting with id " + sightingId));
    }
}
