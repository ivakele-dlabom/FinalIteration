package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "chatgroup")
public class ChatGroup {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "roomID")
    private Integer roomId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "chatAdminUserID")
    private User chatAdmin;

    @Column(name = "publicStatus", length = 20)
    private String publicStatus;

    @Column(name = "createdDate")
    private LocalDate createdDate;

    @Column(name = "groupName", length = 50)
    private String groupName;

    @Lob
    @Basic(fetch = FetchType.LAZY)
    @Column(name = "groupIcon", columnDefinition = "LONGBLOB")
    private byte[] groupIcon;

    @Column(name = "groupInfo", length = 1000)
    private String groupInfo;

    @Column(name = "descr", length = 1000)
    private String descr;
}