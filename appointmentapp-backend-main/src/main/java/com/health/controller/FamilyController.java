package com.health.controller;

import com.health.dto.FamilyDTO;
import com.health.model.Family;
import com.health.service.IFamilyService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/family")
public class FamilyController {

    private final IFamilyService service;

    @Qualifier("defaultMapper")
    private final ModelMapper modelMapper;

    @GetMapping
    public ResponseEntity<List<FamilyDTO>> findAll() throws Exception {
        List<FamilyDTO> list = service.findAll().stream().map(this::convertToDto).toList();
        return ResponseEntity.ok(list);
    }

    private FamilyDTO convertToDto(Family obj) {
        return modelMapper.map(obj, FamilyDTO.class);
    }
}