package com.example.zomato.controller;

import com.example.zomato.model.Restaurant;
import com.example.zomato.repository.RestaurantRepository;
import com.example.zomato.dto.CreateRestaurantDTO;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {
  private final RestaurantRepository restaurantRepository;
  public RestaurantController(RestaurantRepository restaurantRepository){ this.restaurantRepository = restaurantRepository; }

  @GetMapping
  public List<Restaurant> list(@RequestParam(required=false) String city, @RequestParam(required=false) String cuisine){
    if (city != null && !city.isEmpty()) return restaurantRepository.findByCityIgnoreCase(city);
    if (cuisine != null && !cuisine.isEmpty()) return restaurantRepository.findByCuisineIgnoreCase(cuisine);
    return restaurantRepository.findAll();
  }

  @PostMapping
  public ResponseEntity<Restaurant> create(@RequestBody CreateRestaurantDTO dto){
    Restaurant r = new Restaurant();
    r.setName(dto.name);
    r.setCity(dto.city);
    r.setCuisine(dto.cuisine);
    r.setImageUrl(dto.imageUrl);
    if (dto.rating != null) r.setRating(dto.rating);
    return new ResponseEntity<>(restaurantRepository.save(r), HttpStatus.CREATED);
  }
}
