package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Cart;
import hibernate.HibernateUtil;
import hibernate.Product;
import hibernate.User;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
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
import org.hibernate.Transaction;
import org.hibernate.criterion.Criterion;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "SignIn", urlPatterns = {"/SignIn"})
public class SignIn extends HttpServlet {
    
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        HttpSession ses = request.getSession();
        
        JsonObject signIn = gson.fromJson(request.getReader(), JsonObject.class);
        
        String email = signIn.has("email") ? signIn.get("email").getAsString() : "";
        String password = signIn.has("password") ? signIn.get("password").getAsString() : "";
        
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);
        
        if (email.isEmpty()) {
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
            
            List list = criteria.list();
            
            if (list.isEmpty()) {
                responseObject.addProperty("message", "Invalid Credentials!");
            } else {
                User u = (User) list.get(0);
                
                if (!u.getVerification().equals("verified")) {
                    ses.setAttribute("email", email);
                    responseObject.addProperty("status", true);
                    responseObject.addProperty("message", "1");
                } else {
                    ses.setAttribute("user", u);

                    // move guest session cart into the user's DB cart
                    ArrayList<Cart> sessionCart = (ArrayList<Cart>) ses.getAttribute("sessionCart");
                    if (sessionCart != null) {
                        Transaction tr = s.beginTransaction();
                        for (Cart sc : sessionCart) {
                            Product product = (Product) s.get(Product.class, sc.getProduct().getId());
                            Criteria c1 = s.createCriteria(Cart.class);
                            c1.add(Restrictions.eq("user", u));
                            c1.add(Restrictions.eq("product", product));
                            if (c1.list().isEmpty()) {
                                Cart cart = new Cart();
                                cart.setQty(sc.getQty());
                                cart.setUser(u);
                                cart.setProduct(product);
                                s.save(cart);
                            } else {
                                Cart cart = (Cart) c1.list().get(0);
                                int newQty = Integer.parseInt(cart.getQty()) + Integer.parseInt(sc.getQty());
                                cart.setQty(String.valueOf(newQty));
                                s.update(cart);
                            }
                        }
                        tr.commit();
                        ses.removeAttribute("sessionCart");
                    }
                    responseObject.addProperty("status", true);
                    responseObject.addProperty("message", "Login Success");
                }
            }
            s.close();
        }
        
        String responseText = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(responseText);
    }
    
//    @Override
//    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
//        JsonObject responseObject = new JsonObject();
//        responseObject.addProperty("status", false);
//        
//        if (request.getSession().getAttribute("user") != null ) {
////            String email = request.getSession().getAttribute("email").toString();
////            SessionFactory sf = HibernateUtil.getSessionFactory();
////            Session s =sf.openSession();
////            
////            Criteria c = s.createCriteria(User.class);
////            c.add(Restrictions.eq("email", email));
////            if (!c.list().isEmpty()) {
////                
////            }
//            responseObject.addProperty("message", "1");
//        } else {
//            responseObject.addProperty("message", "2");
//        }
//        
//        Gson gson = new Gson();
//        String toJson = gson.toJson(responseObject);
//        response.setContentType("application/json");
//        response.getWriter().write(toJson);
//    }
}