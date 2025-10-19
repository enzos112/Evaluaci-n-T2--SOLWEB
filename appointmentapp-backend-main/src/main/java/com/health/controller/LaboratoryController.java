package com.health.controller;

import com.health.dto.LaboratoryDTO;
import com.health.model.Laboratory;
import com.health.service.ILaboratoryService;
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
@RequestMapping("/laboratory")
public class LaboratoryController {

    private final ILaboratoryService service;

    @Qualifier("defaultMapper")
    private final ModelMapper modelMapper;

    @GetMapping
    public ResponseEntity<List<LaboratoryDTO>> findAll() throws Exception {
        List<LaboratoryDTO> list = service.findAll().stream().map(this::convertToDto).toList();
        return ResponseEntity.ok(list);
    }

    private LaboratoryDTO convertToDto(Laboratory obj) {
        return modelMapper.map(obj, LaboratoryDTO.class);
    }
}