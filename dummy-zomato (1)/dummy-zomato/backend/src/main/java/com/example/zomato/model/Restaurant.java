package com.example.zomato.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

@Entity
@Table(name = "restaurants")
public class Restaurant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank private String name;
    @NotBlank private String city;
    @NotBlank private String cuisine;
    private String imageUrl;
    @Column(precision = 2, scale = 1)
    private BigDecimal rating = new BigDecimal("4.0");
    public Restaurant() {}
    public Long getId() { return id; } public void setId(Long id) { this.id = id; }
    public String getName() { return name; } public void setName(String name) { this.name = name; }
    public String getCity() { return city; } public void setCity(String city) { this.city = city; }
    public String getCuisine() { return cuisine; } public void setCuisine(String cuisine) { this.cuisine = cuisine; }
    public String getImageUrl() { return imageUrl; } public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public BigDecimal getRating() { return rating; } public void setRating(BigDecimal rating) { this.rating = rating; }
}
