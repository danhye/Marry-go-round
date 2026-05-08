package com.marrygoround.backend.api.user.entity;

import com.marrygoround.backend.global.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

import java.time.LocalDate;

@Entity
@Table(name = "users")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@SuperBuilder
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class User extends BaseEntity {

    @Column(nullable = false, length = 100, unique = true)
    private String email;

    @Column(nullable = false, length = 50, unique = true)
    private String nickname;

    @Column(nullable = false, length = 255)
    private String password;

    @Column(nullable = false, length = 20)
    private String name;

    @Column(nullable = false)
    private LocalDate birth;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private Gender gender;

    @Enumerated(EnumType.STRING)
    @Column(name = "available_time", nullable = false, length = 20)
    private AvailableTime availableTime;

    @Column(length = 4)
    private String mbti;

    @Column(name = "preferred_region1", length = 10)
    private String preferredRegion1;

    @Column(name = "preferred_region2", length = 10)
    private String preferredRegion2;

    @Column(name = "preferred_region3", length = 10)
    private String preferredRegion3;

    @Column(columnDefinition = "TEXT")
    private String bio;

    private Integer height;

    private Integer weight;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private Drinking drinking;

    private Boolean smoking;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private Religion religion;

    @Column(length = 50)
    private String company;

    @Column(name = "job_category", length = 50)
    private String jobCategory;

    @Column(length = 50)
    private String university;

    @Builder.Default
    @Column(name = "employment_verified", nullable = false)
    private Boolean employmentVerified = false;

    @Builder.Default
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private UserStatus status = UserStatus.ACTIVE;
}
