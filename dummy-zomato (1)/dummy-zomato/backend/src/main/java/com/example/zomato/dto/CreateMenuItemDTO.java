package com.example.zomato.dto;
import java.math.BigDecimal;
public class CreateMenuItemDTO {
  public Long restaurantId;
  public String name;
  public String description;
  public BigDecimal price;
  public Boolean veg;
  public String imageUrl;
}
