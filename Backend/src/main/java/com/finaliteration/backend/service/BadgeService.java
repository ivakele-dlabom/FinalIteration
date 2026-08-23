package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.BadgeRequest;
import com.finaliteration.backend.dto.BadgeResponse;
import com.finaliteration.backend.exception.ResourceNotFoundException;
import com.finaliteration.backend.model.Badge;
import com.finaliteration.backend.repository.BadgeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class BadgeService {

    private final BadgeRepository badgeRepository;

    @Transactional(readOnly = true)
    public List<BadgeResponse> getAllBadges() {
        return badgeRepository.findAll()
                .stream()
                .map(BadgeResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public BadgeResponse getBadgeById(Integer badgeId) {
        Badge badge = getBadgeEntityById(badgeId);
        return BadgeResponse.from(badge);
    }

    public BadgeResponse createBadge(BadgeRequest badgeRequest) throws IOException {
        checkIfValidBadge(badgeRequest);

        if (badgeRepository.existsByBadgeName(badgeRequest.getName())) {
            throw new IllegalArgumentException("A badge with this name already exists");
        }

        Badge badge = new Badge();
        badge.setBadgeName(badgeRequest.getName());
        badge.setBadgeDescription(badgeRequest.getDescription());

        MultipartFile photo = badgeRequest.getPhoto();
        if (photo != null && !photo.isEmpty()) {
            badge.setBadgeImg(photo.getBytes());
            badge.setBadgeImgType(photo.getContentType());
        }

        Badge savedBadge = badgeRepository.save(badge);
        return BadgeResponse.from(savedBadge);
    }

    public BadgeResponse updateBadge(Integer badgeId, BadgeRequest badgeRequest) throws IOException {
        Badge badge = getBadgeEntityById(badgeId);

        checkIfValidBadge(badgeRequest);

        badge.setBadgeName(badgeRequest.getName());
        badge.setBadgeDescription(badgeRequest.getDescription());

        MultipartFile photo = badgeRequest.getPhoto();
        if (photo != null && !photo.isEmpty()) {
            badge.setBadgeImg(photo.getBytes());
        }

        Badge savedBadge = badgeRepository.save(badge);
        return BadgeResponse.from(savedBadge);
    }

    public void deleteBadge(Integer badgeId) {
        Badge badge = getBadgeEntityById(badgeId);
        badgeRepository.delete(badge);
    }

    @Transactional(readOnly = true)
    public byte[] getBadgeImage(Integer badgeId) {
        Badge badge = getBadgeEntityById(badgeId);

        if (badge.getBadgeImg() == null || badge.getBadgeImg().length == 0) {
            throw new ResourceNotFoundException("Badge image is empty");
        }

        return badge.getBadgeImg();
    }

    private Badge getBadgeEntityById(Integer badgeId) {
        return badgeRepository.findById(badgeId)
                .orElseThrow(() -> new ResourceNotFoundException("Badge not found with id " + badgeId));
    }

    private void checkIfValidBadge(BadgeRequest badgeRequest) {
        if (badgeRequest.getName() == null || badgeRequest.getName().isBlank()) {
            throw new IllegalArgumentException("Badge name is required");
        }

        if (badgeRequest.getDescription() == null || badgeRequest.getDescription().isBlank()) {
            throw new IllegalArgumentException("Badge description is required");
        }
    }

}