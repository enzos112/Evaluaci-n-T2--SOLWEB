package com.health.repository;

import com.health.model.Family;
import org.springframework.stereotype.Repository;

@Repository
public interface IFamilyRepository extends IGenericRepository<Family, Integer> {
}