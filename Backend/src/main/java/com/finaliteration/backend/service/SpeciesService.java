package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.*;
import com.finaliteration.backend.exception.ResourceNotFoundException;
import com.finaliteration.backend.model.AnimalGroup;
import com.finaliteration.backend.model.Species;
import com.finaliteration.backend.repository.SpeciesRepository;
import com.finaliteration.backend.repository.AnimalGroupRepository;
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
public class SpeciesService {

    private final AnimalGroupRepository animalGroupRepository;
    private final SpeciesRepository speciesRepository;
    private final SpeciesPhotoService speciesPhotoService;

    @Transactional(readOnly = true)
    public List<SpeciesResponse> getAllSpecies() {
        return speciesRepository.findAll()
                .stream()
                .map(SpeciesResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<SpeciesByAnGroupResponse> getSpeciesByAnimalGroupId(Integer id) {
        if (!animalGroupRepository.existsById(id))
            throw new ResourceNotFoundException("Animal group with id " + id + " does not exist");

        return speciesRepository.findByAnimalGroupAnimalID(id)
                .stream()
                .map(SpeciesByAnGroupResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<SpeciesSearchResponse> getAllSpeciesSearchNames()
    { List<Species> speciesList = speciesRepository.findAll();
        List<SpeciesSearchResponse> speciesSearchResponses = new ArrayList<>();

        for (Species curSpecies : speciesList)
        {if(!curSpecies.getCommonName().contains("Unknown"))
            speciesSearchResponses.add(new SpeciesSearchResponse(curSpecies.getSpeciesId(),curSpecies.getCommonName(), curSpecies.getScientificName(), curSpecies.getAnimalType()));}

        return speciesSearchResponses;
    }

    @Transactional(readOnly = true)
    public SpeciesResponse getSpeciesById(Integer id) {
        Species species = getSpeciesEntityById(id);
        SpeciesResponse response = SpeciesResponse.from(species);
        response.setPhotoURLs(
                speciesPhotoService.getPhotosBySpeciesId(id)
                        .stream()
                        .map(SpeciesPhotoResponse::getPhotoURL)
                        .toList()
        );
        return response;
    }
    public SpeciesResponse createSpecies(SpeciesRequest speciesRequest) throws IOException {
        AnimalGroup animalGroup = animalGroupRepository.findById(speciesRequest.getAnimalId())
                .orElseThrow(() -> new ResourceNotFoundException("AnimalGroup not found with id " + speciesRequest.getAnimalId()));

        if (speciesRequest.getScientificName() != null
                && speciesRepository.existsByScientificNameIgnoreCase(speciesRequest.getScientificName())) {
            throw new IllegalArgumentException("An animal with this scientific name already exists");
        }

        if (speciesRequest.getRangeMapFile() == null || speciesRequest.getRangeMapFile().isEmpty()) {
            throw new IllegalArgumentException("Range map is required");
        }

        Species species = new Species();
        species.setAnimalGroup(animalGroup);

        applySpeciesRequest(species, speciesRequest);

        MultipartFile rangeMapFile = speciesRequest.getRangeMapFile();
        if (rangeMapFile != null && !rangeMapFile.isEmpty()) {
            species.setRangeMap(rangeMapFile.getBytes());
        }

        Species savedSpecies = speciesRepository.save(species);

        List<SpeciesPhotoResponse> photoResponses = speciesPhotoService.savePhotos(savedSpecies, speciesRequest.getPhotos());

        SpeciesResponse response = SpeciesResponse.from(savedSpecies);
        response.setPhotoURLs(photoResponses.stream().map(SpeciesPhotoResponse::getPhotoURL).toList());
        return response;
    }
    public SpeciesResponse updatedSpecies(Integer speciesID, SpeciesRequest speciesRequest) throws IOException {
        Species species = getSpeciesEntityById(speciesID);

        if (speciesRequest.getAnimalId() == null) {
            throw new IllegalArgumentException("Animal ID is required");
        }

        AnimalGroup animalGroup = animalGroupRepository.findById(speciesRequest.getAnimalId())
                .orElseThrow(() -> new ResourceNotFoundException("AnimalGroup not found with id " + speciesRequest.getAnimalId()));

        species.setAnimalGroup(animalGroup);

        applySpeciesRequest(species, speciesRequest);

        MultipartFile rangeMapFile = speciesRequest.getRangeMapFile();
        if (rangeMapFile != null && !rangeMapFile.isEmpty()) {
            species.setRangeMap(rangeMapFile.getBytes());
        }

        Species savedSpecies = speciesRepository.save(species);

        List<SpeciesPhotoResponse> photoResponses = speciesPhotoService.savePhotos(savedSpecies, speciesRequest.getPhotos());

        SpeciesResponse response = SpeciesResponse.from(savedSpecies);
        response.setPhotoURLs(photoResponses.stream().map(SpeciesPhotoResponse::getPhotoURL).toList());
        return response;
    }

    public void deleteSpecies(Integer speciesID) {
        Species species = getSpeciesEntityById(speciesID);
        speciesRepository.delete(species);
    }

    @Transactional(readOnly = true)
    public byte[] getRangeMap(Integer speciesID) {
        Species species = getSpeciesEntityById(speciesID);

        if (species.getRangeMap() == null || species.getRangeMap().length == 0)
            throw new ResourceNotFoundException("Range map is empty");

        return species.getRangeMap();
    }

    @Transactional(readOnly = true)
    public byte[] getFirstPhoto(Integer speciesId) {
        var photos = speciesPhotoService.getPhotosBySpeciesId(speciesId);
        if (photos.isEmpty()) {
            return null;
        }
        return speciesPhotoService.getPhotoImage(photos.get(0).getPhotoId());
    }

    private Species getSpeciesEntityById(Integer speciesID) {
        return speciesRepository.findBySpeciesId(speciesID)
                .orElseThrow(() -> new ResourceNotFoundException("Species not found with id " + speciesID));
    }

    //Get distinct list by animalID
    public List<String> getDistinctAnimalTypes(int animalID){
        return speciesRepository.findDistinctAnimalTypeByAnimalGroupAnimalID(animalID);
    }

    //Get all distinct types excluding N.A.
    @Transactional(readOnly = true)
    public List<AnimalTypeResponse> getAllDistinctAnimalTypes(){
        return speciesRepository.findDistinctAnimalTypes();
    }

    private void applySpeciesRequest(Species species, SpeciesRequest speciesRequest) {
        checkIfValidUpdate(speciesRequest);

        species.setScientificName(speciesRequest.getScientificName());
        species.setCommonName(speciesRequest.getCommonName());
        species.setIUCNStatus(speciesRequest.getIucnStatus());
        species.setAnimalType(speciesRequest.getAnimalType());
        species.setGeneralInfo(speciesRequest.getGeneralInfo());
        species.setSize(speciesRequest.getSize());
        species.setVoice(speciesRequest.getVoice());
        species.setDiet(speciesRequest.getDiet());
        species.setHabitat(speciesRequest.getHabitat());
        species.setGeneralHabits(speciesRequest.getGeneralHabits());
        species.setBreeding(speciesRequest.getBreeding());
        species.setIdentifyingFeatures(speciesRequest.getIdentifyingFeatures());
        species.setSimilarSpecies(speciesRequest.getSimilarSpecies());
        species.setRangeDesc(speciesRequest.getRangeDesc());
    }

    private void checkIfValidUpdate(SpeciesRequest speciesRequest) {
        if (speciesRequest.getAnimalId() == null) {
            throw new IllegalArgumentException("Animal ID is required");
        }
        if (speciesRequest.getScientificName() == null) {
            throw new IllegalArgumentException("Scientific name is required");
        }
        if (speciesRequest.getCommonName() == null) {
            throw new IllegalArgumentException("Common name is required");
        }
        if (speciesRequest.getIucnStatus() == null) {
            throw new IllegalArgumentException("Iucn status is required");
        }
        if (speciesRequest.getAnimalType() == null) {
            throw new IllegalArgumentException("Animal type is required");
        }
        if (speciesRequest.getGeneralInfo() == null) {
            throw new IllegalArgumentException("General info is required");
        }
        if (speciesRequest.getSize() == null) {
            throw new IllegalArgumentException("Size is info required");
        }
        if (speciesRequest.getVoice() == null) {
            throw new IllegalArgumentException("Voice is info required");
        }
        if (speciesRequest.getDiet() == null) {
            throw new IllegalArgumentException("Diet is info required");
        }
        if (speciesRequest.getHabitat() == null) {
            throw new IllegalArgumentException("Habitat info is required");
        }
        if (speciesRequest.getBreeding() == null) {
            throw new IllegalArgumentException("Breeding info is required");
        }
        if (speciesRequest.getIdentifyingFeatures() == null) {
            throw new IllegalArgumentException("Identifying features is required");
        }
        if (speciesRequest.getSimilarSpecies() == null) {
            throw new IllegalArgumentException("Similar species is required");
        }
        if (speciesRequest.getRangeDesc() == null) {
            throw new IllegalArgumentException("Range desc is required");
        }
    }

}