///*
// * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
// * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
// */
//package controller;
//
//import com.google.gson.Gson;
//import com.google.gson.JsonObject;
//import hibernate.HibernateUtil;
//import hibernate.User;
//import java.io.IOException;
//import java.io.PrintWriter;
//import java.util.Date;
//import javax.servlet.ServletException;
//import javax.servlet.annotation.WebServlet;
//import javax.servlet.http.HttpServlet;
//import javax.servlet.http.HttpServletRequest;
//import javax.servlet.http.HttpServletResponse;
//import javax.servlet.http.HttpSession;
//import model.Mail;
//import model.Util;
//import org.hibernate.Criteria;
//import org.hibernate.Session;
//import org.hibernate.SessionFactory;
//import org.hibernate.criterion.Restrictions;
//
//
//@WebServlet(name = "SignUp", urlPatterns = {"/SignUp"})
//public class SignUp extends HttpServlet {
//
//    @Override
//    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
//        Gson gson = new Gson();
//        JsonObject user = gson.fromJson(request.getReader(), JsonObject.class);
//
//        String fullName = user.get("fullName").getAsString();
//        String email = user.get("email").getAsString();
//        String password = user.get("password").getAsString();
//
//        JsonObject responseObject = new JsonObject();
//        responseObject.addProperty("status", false);
//
//        if (fullName.isEmpty()) {
//            responseObject.addProperty("message", "Yor Full Name Field Can Not Be Empty Man !");
//        } else if (email.isEmpty()) {
//            responseObject.addProperty("message", "Your Email Field Can Not Be Empty !");
//        } else if (!Util.isEmailValid(email)) {
//            responseObject.addProperty("message", "Your Email Was Not Valid!");
//        } else if (password.isEmpty()) {
//            responseObject.addProperty("message", "Your Password Field Can Not Be Empty !");
//        } else if (!Util.ispasswordValid(password)) {
//            responseObject.addProperty("message", "❌ Password is invalid!\nPassword must have:\n- Min 8 characters\n- At least 1 uppercase and 1 lowercase letter\n- At least 1 digit\n- At least 1 special character (@#$%^&+=)");
//        } else {
//            SessionFactory sf = HibernateUtil.getSessionFactory();
//            Session s = sf.openSession();
//
//            Criteria criteria = s.createCriteria(User.class);
//            criteria.add(Restrictions.eq("email", email));
//
//            if (!criteria.list().isEmpty()) {
//                responseObject.addProperty("message", "User with this Email  already registered!");
//            } else {
//                User u = new User();
//                u.setFullName(fullName);
//                u.setEmail(email);
//                u.setPassword(password);
//                u.setDate(new Date());
//
//                String verificationCode = Util.generateCode();
//                u.setVerification(verificationCode);
//
//                s.save(u);
//                s.beginTransaction().commit();
//
//                new Thread(new Runnable() {
//                    @Override
//                    public void run() {
//                        String htmlContent
//                                = "<!DOCTYPE html>"
//                                + "<html><head><meta charset='UTF-8'></head><body>"
//                                + "<div style='background:#f4f1ee;padding:2rem;font-family:Georgia,serif;'>"
//                                + "<div style='max-width:560px;margin:0 auto;background:#fff;border-radius:2px;overflow:hidden;'>"
//                                + // Header
//                                "<div style='background:#1a1a1a;padding:2.5rem 2rem 2rem;text-align:center;'>"
//                                + "<div style='letter-spacing:0.35em;font-size:11px;color:#9b8f82;font-family:Arial,sans-serif;margin-bottom:10px;'>EST. 2024</div>"
//                                + "<div style='font-family:Georgia,serif;font-size:36px;color:#fff;letter-spacing:0.18em;font-weight:400;margin-bottom:6px;'>OUTFIQUE</div>"
//                                + "<div style='width:40px;height:1px;background:#c5a882;margin:0 auto 8px;'></div>"
//                                + "<div style='letter-spacing:0.22em;font-size:9px;color:#9b8f82;font-family:Arial,sans-serif;'>CLOTHING STORE</div>"
//                                + "</div>"
//                                + // Gold divider
//                                "<div style='height:4px;background:linear-gradient(90deg,#c5a882 0%,#e8d5bf 50%,#c5a882 100%);'></div>"
//                                + // Body
//                                "<div style='padding:3rem 2.5rem 2rem;text-align:center;'>"
//                                + "<div style='font-family:Georgia,serif;font-size:22px;color:#1a1a1a;letter-spacing:0.06em;margin-bottom:0.6rem;font-weight:400;'>Verify Your Account</div>"
//                                + "<div style='width:28px;height:1px;background:#c5a882;margin:0 auto 1.5rem;'></div>"
//                                + "<p style='font-family:Arial,sans-serif;font-size:14px;color:#6b6b6b;line-height:1.8;margin:0 0 2rem;'>"
//                                + "Welcome to Outfique. Please use the verification code below to confirm your email address and begin your journey with us."
//                                + "</p>"
//                                + // Code box
//                                "<div style='background:#faf8f5;border:1px solid #e8ddd3;border-radius:2px;padding:2rem 1.5rem;margin:0 0 1.5rem;'>"
//                                + "<div style='font-family:Arial,sans-serif;font-size:10px;letter-spacing:0.3em;color:#9b8f82;margin-bottom:1rem;'>YOUR CODE</div>"
//                                + "<div style='font-family:Courier New,monospace;font-size:42px;letter-spacing:0.25em;color:#1a1a1a;font-weight:700;margin-bottom:0.6rem;'>" + verificationCode + "</div>"
//                                + "<div style='font-family:Arial,sans-serif;font-size:11px;color:#9b8f82;letter-spacing:0.1em;'>Valid for 15 minutes</div>"
//                                + "</div>"
//                                + // Button
//                                "<a href='#' style='display:inline-block;background:#1a1a1a;color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.25em;padding:14px 36px;border-radius:1px;'>VERIFY MY ACCOUNT</a>"
//                                + "</div>"
//                                + // Features strip
//                                "<div style='padding:1.5rem 2.5rem;background:#faf8f5;border-top:1px solid #e8ddd3;text-align:center;'>"
//                                + "<p style='font-family:Arial,sans-serif;font-size:11px;color:#6b6b6b;letter-spacing:0.12em;'>New arrivals weekly &nbsp;|&nbsp; Members-only exclusives &nbsp;|&nbsp; Free delivery</p>"
//                                + "</div>"
//                                + // Footer
//                                "<div style='padding:1.5rem 2.5rem;text-align:center;background:#1a1a1a;'>"
//                                + "<div style='font-family:Georgia,serif;font-size:14px;color:#9b8f82;letter-spacing:0.12em;margin-bottom:0.8rem;font-style:italic;'>\"Style is a way to say who you are without speaking.\"</div>"
//                                + "<div style='width:24px;height:0.5px;background:#c5a882;margin:0 auto 1rem;'></div>"
//                                + "<div style='font-family:Arial,sans-serif;font-size:10px;color:#555;letter-spacing:0.15em;line-height:1.8;'>"
//                                + "If you didn't create this account, ignore this email.<br>"
//                                + "&copy; 2024 Outfique Clothing Store. All rights reserved."
//                                + "</div>"
//                                + "</div>"
//                                + "</div></div></body></html>";
//
//                        Mail.sendMail(email, "Verify your Outfique account", htmlContent);
//                    }
//                }).start();
//                
//                HttpSession ses = request.getSession();
//                ses.setAttribute("email", email);
//                responseObject.addProperty("status", true);
//                responseObject.addProperty("message", "Resgistration Successs !  Please Check Your Email For The Verification Code !");
//            }
//        }
//        String responseText = gson.toJson(responseObject);
//        response.setContentType("application/json");
//        response.getWriter().write(responseText);
//    }
//
//}
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.User;
import java.io.IOException;
import java.util.Date;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import model.PasswordUtil;
import model.Util;
import model.VerificationMail;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "SignUp", urlPatterns = {"/SignUp"})
public class SignUp extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        JsonObject user = gson.fromJson(request.getReader(), JsonObject.class);

        String fullName = str(user, "fullName");
        String email = str(user, "email");
        String password = str(user, "password");

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        if (fullName.isEmpty()) {
            responseObject.addProperty("message", "Yor Full Name Field Can Not Be Empty Man !");
        } else if (email.isEmpty()) {
            responseObject.addProperty("message", "Your Email Field Can Not Be Empty !");
        } else if (!Util.isEmailValid(email)) {
            responseObject.addProperty("message", "Your Email Was Not Valid!");
        } else if (password.isEmpty()) {
            responseObject.addProperty("message", "Your Password Field Can Not Be Empty !");
        } else if (!Util.ispasswordValid(password)) {
            responseObject.addProperty("message", "❌ Password is invalid!\nPassword must have:\n- Min 8 characters\n- At least 1 uppercase and 1 lowercase letter\n- At least 1 digit\n- At least 1 special character (@#$%^&+=)");
        } else {
            register(request, fullName, email, password, responseObject);
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }

    private void register(HttpServletRequest request, String fullName, String email, String password, JsonObject out) {
        Session s = HibernateUtil.getSessionFactory().openSession();
        try {
            Criteria criteria = s.createCriteria(User.class);
            criteria.add(Restrictions.eq("email", email));

            if (!criteria.list().isEmpty()) {
                out.addProperty("message", "User with this Email  already registered!");
                return;
            }

            String code = Util.generateCode();

            User u = new User();
            u.setFullName(fullName);
            u.setEmail(email);
            u.setPassword(PasswordUtil.hash(password));
            u.setDate(new Date());
            u.setVerification(code);
            u.setVerificationExpires(Util.newCodeExpiry());

            Transaction tr = s.beginTransaction();
            try {
                s.save(u);
                tr.commit();
            } catch (RuntimeException e) {
                tr.rollback();
                throw e;
            }

            VerificationMail.sendAsync(email, code);

            request.getSession().setAttribute("email", email);
            out.addProperty("status", true);
            out.addProperty("message", "Resgistration Successs !  Please Check Your Email For The Verification Code !");
        } finally {
            s.close();
        }
    }

    private static String str(JsonObject o, String key) {
        return o.has(key) && !o.get(key).isJsonNull() ? o.get(key).getAsString().trim() : "";
    }
}