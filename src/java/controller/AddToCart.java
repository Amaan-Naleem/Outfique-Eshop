package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Cart;
import hibernate.HibernateUtil;
import hibernate.Product;
import hibernate.User;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "AddToCart", urlPatterns = {"/AddToCart"})
public class AddToCart extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String prId = request.getParameter("prId");
        String qty = request.getParameter("qty");
        System.out.println(prId);

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        //add to cart processs
        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();
        Transaction tr = s.beginTransaction();

        Product product = (Product) s.get(Product.class, Integer.valueOf(prId));

//        User user = (User) request.getSession().getAttribute("user");
//        Criteria c1 = s.createCriteria(Cart.class);
//        c1.add(Restrictions.eq("user", user));
//        c1.add(Restrictions.eq("product", product));
//        
//        if (c1.list().isEmpty()) {
//            Cart  cart  = new Cart();
//            cart.setQty(qty);
//            cart.setUser(user);
//            cart.setProduct(product);
//            s.save(cart);
//            tr.commit();
//           responseObject.addProperty("status", true);
//           responseObject.addProperty("message", "Product Added To Cart");
//        }else{
//            Cart cart = (Cart) c1.uniqueResult();
//            int newQty = Integer.parseInt(cart.getQty()) + Integer.parseInt(qty);
//            cart.setQty(qty);
//            s.update(cart);
//            tr.commit();
//        }
        HttpSession ses = request.getSession();

        User user = (User) ses.getAttribute("user");

        if (user != null) {
            Criteria c1 = s.createCriteria(Cart.class);
            c1.add(Restrictions.eq("user", user));
            c1.add(Restrictions.eq("product", product));

            if (c1.list().isEmpty()) {
                Cart cart = new Cart();
                cart.setQty(qty);
                cart.setUser(user);
                cart.setProduct(product);
                s.save(cart);
                responseObject.addProperty("message", "Product Added To the cart!");
            } else {
                Cart cart = (Cart) c1.list().get(0);
                int newQty = Integer.parseInt(cart.getQty()) + Integer.parseInt(qty);
                cart.setQty(String.valueOf(newQty));
                s.update(cart);
                responseObject.addProperty("message", "Product cart Updated");
            }
            tr.commit();
            responseObject.addProperty("status", true);

        } else if (ses.getAttribute("sessionCart") == null) {
            ArrayList<Cart> sessCarts = new ArrayList<>();
            Cart cart = new Cart();
            cart.setQty(qty);
            cart.setUser(null);
            cart.setProduct(product);
            sessCarts.add(cart);
            ses.setAttribute("sessionCart", sessCarts);
            responseObject.addProperty("status", true);
            responseObject.addProperty("message", "Product Added To the cart!");

        } else {
             ArrayList<Cart> SesssionList = (ArrayList<Cart>) ses.getAttribute("sessionCart");
           Cart foundedCart = null;
            for (Cart cart : SesssionList) {
                if (cart.getProduct().getId() == product.getId()) {
                    foundedCart = cart;
                    break;
                }
            }
            if (foundedCart != null) {
                int newQty = Integer.parseInt(foundedCart.getQty()) + Integer.parseInt(qty);
                foundedCart.setQty(String.valueOf(newQty));
            } else {
                foundedCart = new Cart();
                foundedCart.setQty(qty);
                foundedCart.setProduct(product);
                SesssionList.add(foundedCart);
            }
            responseObject.addProperty("status", true);
            responseObject.addProperty("message", "Product cart Updated");
        }

        s.close();
        //add to cart end 

        response.setContentType("application/json");
        String toJson = gson.toJson(responseObject);
        response.getWriter().write(toJson);
    }

}