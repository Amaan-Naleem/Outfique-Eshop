package controller;

import com.google.gson.Gson;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import hibernate.Brand;
import hibernate.HibernateUtil;
import hibernate.Model;
import hibernate.Product;
import hibernate.Qualty;
import hibernate.Status;
import java.io.IOException;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "SearchProducts", urlPatterns = {"/SearchProducts"})
public class SearchProducts extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        JsonObject requestJsonObject = gson.fromJson(request.getReader(), JsonObject.class);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        try {
            Criteria c1 = s.createCriteria(Product.class);

            JsonElement brandEl = requestJsonObject.get("brand_option");
            if (brandEl != null && !brandEl.isJsonNull() && !brandEl.getAsString().isEmpty()) {
                Criteria c2 = s.createCriteria(Brand.class);
                c2.add(Restrictions.eq("name", brandEl.getAsString()));
                Brand brand = (Brand) c2.uniqueResult();

                if (brand != null) {
                    Criteria c3 = s.createCriteria(Model.class);
                    c3.add(Restrictions.eq("brand", brand));
                    List<Model> modelList = c3.list();

                    if (!modelList.isEmpty()) {
                        c1.add(Restrictions.in("model", modelList));
                    } else {
                        responseObject.add("productList", gson.toJsonTree(new java.util.ArrayList<Product>()));
                        responseObject.addProperty("status", true);
                        response.setContentType("application/json");
                        response.getWriter().write(gson.toJson(responseObject));
                        return;
                    }
                }
            }

            
            
            if (requestJsonObject.has("price_range_start")& requestJsonObject.has("price_range_end")) {
                double price_range_start = requestJsonObject.get("price_range_start").getAsDouble();
                double price_range_end = requestJsonObject.get("price_range_end").getAsDouble();
                
                c1.add(Restrictions.ge("price", price_range_start));
                c1.add(Restrictions.le("price", price_range_end));
            }
            Status status = (Status) s.get(Status.class, 2);
            c1.add(Restrictions.eq("status", status));

//            condition
            if (requestJsonObject.has("condition_option")) {

                JsonElement conditionEl = requestJsonObject.get("condition_option");
                if (conditionEl != null && !conditionEl.isJsonNull() && !conditionEl.getAsString().isEmpty()) {
                    String qualityValue = conditionEl.getAsString();

                    Criteria c4 = s.createCriteria(hibernate.Condition.class);
                    c4.add(Restrictions.eq("name", qualityValue));
                    hibernate.Condition condition = (hibernate.Condition) c4.uniqueResult();

                    c1.add(Restrictions.eq("condition", condition));
                }
            }

//            color
            if (requestJsonObject.has("color_option")) {

                JsonElement colorEl = requestJsonObject.get("color_option");
                if (colorEl != null && !colorEl.isJsonNull() && !colorEl.getAsString().isEmpty()) {
                    String colorName = colorEl.getAsString();

                    Criteria c5 = s.createCriteria(hibernate.Color.class);
                    c5.add(Restrictions.eq("name", colorName));
                    hibernate.Color color = (hibernate.Color) c5.uniqueResult();

                    c1.add(Restrictions.eq("color", color));
                }
            }

            //            brand
            if (requestJsonObject.has("brand_option")) {

                JsonElement brandValueEl = requestJsonObject.get("brand_option");
                if (brandValueEl != null && !brandValueEl.isJsonNull() && !brandValueEl.getAsString().isEmpty()) {
                    String brandvalue = brandValueEl.getAsString();

                    Criteria c6 = s.createCriteria(hibernate.Brand.class);
                    c6.add(Restrictions.eq("name", brandvalue));
                    hibernate.Brand brand = (hibernate.Brand) c6.uniqueResult();

                    c1.add(Restrictions.eq("brand", brand));
                }
            }

            //            model
            if (requestJsonObject.has("model-option")) {

                JsonElement modelVale = requestJsonObject.get("model-option");
                if (modelVale != null && !modelVale.isJsonNull() && !modelVale.getAsString().isEmpty()) {
                    String modelName = modelVale.getAsString();

                    Criteria c7 = s.createCriteria(hibernate.Model.class);
                    c7.add(Restrictions.eq("name", modelName));
                    hibernate.Model model = (hibernate.Model) c7.uniqueResult();

                    c1.add(Restrictions.eq("model", model));
                }
            }
            
            
              //            Size
            if (requestJsonObject.has("size-option")) {

                JsonElement sizevalue = requestJsonObject.get("size-option");
                if (sizevalue != null && !sizevalue.isJsonNull() && !sizevalue.getAsString().isEmpty()) {
                    String sizeValue = sizevalue.getAsString();

                    Criteria c8 = s.createCriteria(hibernate.Size.class);
                    c8.add(Restrictions.eq("name", sizeValue));
                    hibernate.Size size = (hibernate.Size) c8.uniqueResult();

                    c1.add(Restrictions.eq("size", size));
                }
            }
            List<Product> productList = c1.list();
            for (Product product : productList) {
                product.setUser(null);
            }

            responseObject.add("productList", gson.toJsonTree(productList));
            responseObject.addProperty("status", true);
        } finally {
            s.close();
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
    }
}
