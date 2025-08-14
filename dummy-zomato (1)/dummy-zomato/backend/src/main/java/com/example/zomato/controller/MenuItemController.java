package com.example.zomato.controller;

import com.example.zomato.dto.CreateMenuItemDTO;
import com.example.zomato.model.MenuItem;
import com.example.zomato.model.Restaurant;
import com.example.zomato.repository.MenuItemRepository;
import com.example.zomato.repository.RestaurantRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/menu")
public class MenuItemController {
  private final MenuItemRepository menuItemRepository;
  private final RestaurantRepository restaurantRepository;
  public MenuItemController(MenuItemRepository menuItemRepository, RestaurantRepository restaurantRepository){
    this.menuItemRepository = menuItemRepository;
    this.restaurantRepository = restaurantRepository;
  }

  @GetMapping("/{restaurantId}")
  public List<MenuItem> list(@PathVariable Long restaurantId){ return menuItemRepository.findByRestaurantId(restaurantId); }

  @PostMapping
  public ResponseEntity<MenuItem> create(@RequestBody CreateMenuItemDTO dto){
    Restaurant r = restaurantRepository.findById(dto.restaurantId).orElseThrow();
    MenuItem m = new MenuItem();
    m.setRestaurant(r);
    m.setName(dto.name);
    m.setDescription(dto.description);
    m.setPrice(dto.price);
    m.setVeg(dto.veg != null ? dto.veg : Boolean.TRUE);
    m.setImageUrl(dto.imageUrl);
    return new ResponseEntity<>(menuItemRepository.save(m), HttpStatus.CREATED);
  }
}
