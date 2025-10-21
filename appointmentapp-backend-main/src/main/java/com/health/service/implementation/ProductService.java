package com.health.service.implementation;

import com.health.model.Product;
import com.health.repository.IGenericRepository;
import com.health.repository.IProductRepository;
import com.health.service.IProductService;
import jakarta.transaction.Transactional;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductService extends GenericService<Product, Integer> implements IProductService {

    private final IProductRepository repo;
    @Override
    protected IGenericRepository<Product, Integer> getRepo() {
        return repo;
    }
}
