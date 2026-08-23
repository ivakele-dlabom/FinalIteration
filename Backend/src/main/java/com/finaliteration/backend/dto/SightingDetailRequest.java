package com.finaliteration.backend.dto;

public record SightingDetailRequest(int sightingId, String location, String sightingDate, String imageURL)
    {}
