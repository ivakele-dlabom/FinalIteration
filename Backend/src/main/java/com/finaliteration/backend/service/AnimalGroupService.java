package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.request.AnimalGroupRequest;
import com.finaliteration.backend.dto.response.AnimalGroupResponse;
import com.finaliteration.backend.exception.ResourceNotFoundException;
import com.finaliteration.backend.model.AnimalGroup;
import com.finaliteration.backend.repository.AnimalGroupRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class AnimalGroupService {

    private final AnimalGroupRepository animalGroupRepository;

    //Return database list
  @Transactional(readOnly = true)
    public List<AnimalGroupResponse> getAllAnimalGroups() {
      return animalGroupRepository.findAll()
              .stream()
              .map(AnimalGroupResponse::from)
              .toList();
  }

  @Transactional(readOnly = true)
    public AnimalGroupResponse getAnimalGroupById(Integer id) {
      AnimalGroup animalGroup = getAnimalGroupByEntityID(id);
      return AnimalGroupResponse.from(animalGroup);
  }

  public AnimalGroupResponse createAnimalGroup(AnimalGroupRequest request)
  {if(request.getAnName() == null || request.getAnName().isEmpty())
    {throw new IllegalArgumentException("Animal name is required");}

  if(request.getAnDescription() == null || request.getAnDescription().isEmpty())
      {throw new IllegalArgumentException("Animal description is required");}

      AnimalGroup animalGroup = AnimalGroup.builder()
          .anName(request.getAnName())
          .anDescription(request.getAnDescription())
          .build();

      AnimalGroup savedAnimalGroup = animalGroupRepository.save(animalGroup);
      return AnimalGroupResponse.from(savedAnimalGroup);
  }

  public AnimalGroupResponse updateAnimalGroup(Integer id, AnimalGroupRequest request)
  {if(request.getAnName() == null || request.getAnName().isEmpty())
      {throw new IllegalArgumentException("Animal name is required");}

  if(request.getAnDescription() == null || request.getAnDescription().isEmpty())
      {throw new IllegalArgumentException("Animal description is required");}

  AnimalGroup animalGroup = getAnimalGroupByEntityID(id);

  animalGroup.setAnName(request.getAnName());
  animalGroup.setAnDescription(request.getAnDescription());

  AnimalGroup savedAnimalGroup = animalGroupRepository.save(animalGroup);
  return AnimalGroupResponse.from(savedAnimalGroup);
  }

    private AnimalGroup getAnimalGroupByEntityID(Integer id)
    {return animalGroupRepository.findById(id).orElseThrow(() ->
            new ResourceNotFoundException("Animal group with id " + id + " not found"));}
}
