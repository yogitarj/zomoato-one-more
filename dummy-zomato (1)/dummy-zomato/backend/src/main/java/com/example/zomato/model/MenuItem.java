package com.example.zomato.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

@Entity
@Table(name = "menu_items")
public class MenuItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "restaurant_id")
    private Restaurant restaurant;
    @NotBlank private String name;
    private String description;
    @NotNull @Column(precision = 10, scale = 2) private BigDecimal price;
    @NotNull private Boolean veg = Boolean.TRUE;
    private String imageUrl;
    public MenuItem(){}
    public Long getId() { return id; } public void setId(Long id) { this.id = id; }
    public Restaurant getRestaurant() { return restaurant; } public void setRestaurant(Restaurant restaurant) { this.restaurant = restaurant; }
    public String getName() { return name; } public void setName(String name) { this.name = name; }
    public String getDescription() { return description; } public void setDescription(String description) { this.description = description; }
    public BigDecimal getPrice() { return price; } public void setPrice(BigDecimal price) { this.price = price; }
    public Boolean getVeg() { return veg; } public void setVeg(Boolean veg) { this.veg = veg; }
    public String getImageUrl() { return imageUrl; } public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}
