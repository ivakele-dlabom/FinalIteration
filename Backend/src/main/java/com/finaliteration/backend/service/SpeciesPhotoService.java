package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.SpeciesPhotoResponse;
import com.finaliteration.backend.exception.ResourceNotFoundException;
import com.finaliteration.backend.model.Species;
import com.finaliteration.backend.model.SpeciesPhoto;
import com.finaliteration.backend.repository.SpeciesPhotoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class SpeciesPhotoService {

    private final SpeciesPhotoRepository speciesPhotoRepository;

    public List<SpeciesPhotoResponse> savePhotos(Species species, List<MultipartFile> photos) throws IOException {
        List<SpeciesPhotoResponse> saved = new ArrayList<>();

        if (photos == null) {
            return saved;
        }

        for (MultipartFile photo : photos) {
            if (photo != null && !photo.isEmpty()) {
                SpeciesPhoto speciesPhoto = new SpeciesPhoto();
                speciesPhoto.setSpeciesID(species);
                speciesPhoto.setPicture(photo.getBytes());
                SpeciesPhoto savedPhoto = speciesPhotoRepository.save(speciesPhoto);
                saved.add(SpeciesPhotoResponse.from(savedPhoto));
            }
        }

        return saved;
    }

    @Transactional(readOnly = true)
    public List<SpeciesPhotoResponse> getPhotosBySpeciesId(Integer speciesId) {
        return speciesPhotoRepository.findBySpeciesId(speciesId)
                .stream()
                .map(SpeciesPhotoResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public byte[] getPhotoImage(Integer photoId) {
        SpeciesPhoto speciesPhoto = speciesPhotoRepository.findById(photoId)
                .orElseThrow(() -> new ResourceNotFoundException("Species photo not found with id " + photoId));

        if (speciesPhoto.getPicture() == null || speciesPhoto.getPicture().length == 0) {
            throw new ResourceNotFoundException("Species photo is empty");
        }

        return speciesPhoto.getPicture();
    }
}