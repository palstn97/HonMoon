package com.A606.hon_moon.user.entity;

import com.A606.hon_moon.global.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "couple")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Couple extends BaseEntity {  // BaseEntity 상속

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "representative_email", length = 255, nullable = false)
    private String representativeEmail;

    @Column(name = "user_key",length = 50)
    private String userKey;

    @Column(length = 50)
    private String card;
}
