package com.health.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.xml.crypto.dsig.spec.XSLTTransformParameterSpec;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductDTO {
    private Integer idProduct;

    @NotNull
    private LaboratoryDTO laboratory;

    @NotNull
    private FamilyDTO family;

    @NotNull
    private CategoryDTO category;

    @NotNull
    @Size(min = 5, max = 40)
    private String name;

    @NotNull
    @Size(min = 5, max = 400)
    private String presentation;

    @Size(min = 5, max = 400)
    @NotNull
    private String description;

    @NotNull
    private double unitPrice;

    @NotNull
    private Integer stock;

    @NotNull
    private LocalDate expired;
}
