package com.gaminglounge.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
@Entity
@Table(name = "offers")
public class Offer {

    @Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;

    private String type;
    private String title;
    private String description;
    private String couponCode;
    private Double discount;
    private Double minOrder;
    private String expiryDate;

    @Column(length = 1000)
    private String image;

    private Boolean enabled;
    private Double comboPrice;
    private Double oldPrice;

    public Offer() {
}

public Offer(
        Long id,
        String type,
        String title,
        String description,
        String couponCode,
        Double discount,
        Double minOrder,
        String expiryDate,
        String image,
        Boolean enabled,
        Double comboPrice,
        Double oldPrice) {

    this.id = id;
    this.type = type;
    this.title = title;
    this.description = description;
    this.couponCode = couponCode;
    this.discount = discount;
    this.minOrder = minOrder;
    this.expiryDate = expiryDate;
    this.image = image;
    this.enabled = enabled;
    this.comboPrice = comboPrice;
    this.oldPrice = oldPrice;
}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getCouponCode() { return couponCode; }
    public void setCouponCode(String couponCode) { this.couponCode = couponCode; }

    public Double getDiscount() { return discount; }
    public void setDiscount(Double discount) { this.discount = discount; }

    public Double getMinOrder() { return minOrder; }
    public void setMinOrder(Double minOrder) { this.minOrder = minOrder; }

    public String getExpiryDate() { return expiryDate; }
    public void setExpiryDate(String expiryDate) { this.expiryDate = expiryDate; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public Boolean getEnabled() { return enabled; }
    public void setEnabled(Boolean enabled) { this.enabled = enabled; }

    public Double getComboPrice() { return comboPrice; }
    public void setComboPrice(Double comboPrice) { this.comboPrice = comboPrice; }

    public Double getOldPrice() { return oldPrice; }
    public void setOldPrice(Double oldPrice) { this.oldPrice = oldPrice; }
}