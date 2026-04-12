/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.User;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Criterion;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author Amaan
 */
@WebServlet(name = "SignIn", urlPatterns = {"/SignIn"})
public class SignIn extends HttpServlet {
    
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        HttpSession ses = request.getSession();
        
        JsonObject signIn = gson.fromJson(request.getReader(), JsonObject.class);
        
        String email = signIn.get("email").getAsString();
        String password = signIn.get("password").getAsString();
        
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);
        
        if (signIn.isEmpty()) {
            responseObject.addProperty("message", "Email Field Can Not Be Empty!");
        } else if (!Util.isEmailValid(email)) {
            responseObject.addProperty("message", "Your Email Was Not Valid!");
        } else if (password.isEmpty()) {
            responseObject.addProperty("message", "Password Field Can Not Be Empty !");
        } else if (!Util.ispasswordValid(password)) {
            responseObject.addProperty("message", "❌ Password is invalid!\nPassword must have:\n- Min 8 characters\n- At least 1 uppercase and 1 lowercase letter\n- At least 1 digit\n- At least 1 special character (@#$%^&+=)");
        } else {
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            
            Criteria criteria = s.createCriteria(User.class);
            
            Criterion crt1 = Restrictions.eq("email", email);
            Criterion crt2 = Restrictions.eq("password", password);
            
            criteria.add(crt1);
            criteria.add(crt2);
            
            if (criteria.list().isEmpty()) {
                responseObject.addProperty("message", "Invalid Crendentias!");
            } else {
                User u = (User) criteria.list().get(0);
                
                if (!u.getVerification().equals("verified")) {
                    ses.setAttribute("email", email);
                    
                    responseObject.addProperty("status", true);
                    responseObject.addProperty("message", "1");
                } else {
                    
                    ses.setAttribute("user", u);
                    responseObject.addProperty("message", "2");
                }
            }
            s.close();
        }
        String responseText = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(responseText);
    }
    
}
