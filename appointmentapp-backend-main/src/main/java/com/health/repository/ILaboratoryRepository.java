package com.health.repository;

import com.health.model.Laboratory;
import org.springframework.stereotype.Repository;

@Repository
public interface ILaboratoryRepository extends IGenericRepository<Laboratory, Integer> {
}