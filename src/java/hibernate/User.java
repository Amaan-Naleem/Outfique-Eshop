///*
// * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
// * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
// */
//package hibernate;
//
//import java.io.Serializable;
//import java.util.Date;
//import javax.ejb.Init;
//import javax.persistence.Column;
//import javax.persistence.Entity;
//import javax.persistence.GeneratedValue;
//import javax.persistence.GenerationType;
//import javax.persistence.Id;
//import javax.persistence.Table;
//
///**
// *
// * @author Amaan
// */
//@Entity
//@Table(name = "user")
//public class User implements Serializable {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    @Column(name = "id")
//    private Init id;
//    @Column(name = "full_name", length = 45, nullable = false)
//    private String fullName;
//    @Column(name = "email", length = 45, nullable = false)
//    private String email;
//    @Column(name = "password", length = 45, nullable = false)
//    private String password;
//    @Column(name = "verification", length = 45, nullable = false)
//    private String verification;
//    @Column(name = "created_at", nullable = false)
//    private Date date;
//
//    /**
//     * @return the id
//     */
//    public Init getId() {
//        return id;
//    }
//
//    /**
//     * @param id the id to set
//     */
//    public void setId(Init id) {
//        this.id = id;
//    }
//
//    /**
//     * @return the fullName
//     */
//    public String getFullName() {
//        return fullName;
//    }
//
//    /**
//     * @param fullName the fullName to set
//     */
//    public void setFullName(String fullName) {
//        this.fullName = fullName;
//    }
//
//    /**
//     * @return the email
//     */
//    public String getEmail() {
//        return email;
//    }
//
//    /**
//     * @param email the email to set
//     */
//    public void setEmail(String email) {
//        this.email = email;
//    }
//
//    /**
//     * @return the password
//     */
//    public String getPassword() {
//        return password;
//    }
//
//    /**
//     * @param password the password to set
//     */
//    public void setPassword(String password) {
//        this.password = password;
//    }
//
//    /**
//     * @return the verification
//     */
//    public String getVerification() {
//        return verification;
//    }
//
//    /**
//     * @param verification the verification to set
//     */
//    public void setVerification(String verification) {
//        this.verification = verification;
//    }
//
//    /**
//     * @return the date
//     */
//    public Date getDate() {
//        return date;
//    }
//
//    /**
//     * @param date the date to set
//     */
//    public void setDate(Date date) {
//        this.date = date;
//    }
//}
package hibernate;

import java.io.Serializable;
import java.util.Date;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "user")
public class User implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;  // Fixed: use Long instead of javax.ejb.Init

    @Column(name = "full_name", length = 45, nullable = false)
    private String fullName;

    @Column(name = "email", length = 45, nullable = false)
    private String email;

    @Column(name = "password", length = 45, nullable = false)
    private String password;

    @Column(name = "verification", length = 45, nullable = false)
    private String verification;

    @Column(name = "created_at", nullable = false)
    private Date date;

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getVerification() {
        return verification;
    }

    public void setVerification(String verification) {
        this.verification = verification;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }
}