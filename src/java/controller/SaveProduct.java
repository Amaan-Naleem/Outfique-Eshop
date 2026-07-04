/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

/**
 *
 * @author Amaan
 */
@MultipartConfig
@WebServlet(name = "SaveProduct", urlPatterns = {"/SaveProduct"})
public class SaveProduct extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String brandId = request.getParameter("brandId");
        String modelId = request.getParameter("modelId");
        String title = request.getParameter("title");
        String price = request.getParameter("price");
        String categoryId = request.getParameter("categoryId");
        String description = request.getParameter("description");
        String condition = request.getParameter("condition");
        String colorId = request.getParameter("colorId");
        String qty = request.getParameter("qty");
         
        
        
//        System.out.println(brandId);      
//        System.out.println(modelId);
//        System.out.println(title);
//        System.out.println(categoryId);
//        System.out.println(price);
//        System.out.println(description);
//        System.out.println(condition);
//        System.out.println(colorId);
//        System.out.println(qty);

        



    }

}
