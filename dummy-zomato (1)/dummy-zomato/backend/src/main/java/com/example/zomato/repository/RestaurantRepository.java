package com.example.zomato.repository;

import com.example.zomato.model.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
    List<Restaurant> findByCityIgnoreCase(String city);
    List<Restaurant> findByCuisineIgnoreCase(String cuisine);
}
