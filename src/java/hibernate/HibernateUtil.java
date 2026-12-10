//package hibernate;
//
//import org.hibernate.SessionFactory;
//import org.hibernate.cfg.Configuration;
//
//public class HibernateUtil {
//
//    private static final SessionFactory sessionFactory;
//
//    static {
//        try {
////            sessionFactory = new Configuration().configure().buildSessionFactory();
//     Configuration configuration = new Configuration();
//     configuration.configure("hibernate.cfg.xml");
//    
//     
//     sessionFactory = configuration.buildSessionFactory();
//     
//        } catch (Throwable ex) {
//            System.err.println("Initial SessionFactory creation failed." + ex);
//            throw new ExceptionInInitializerError(ex);
//        }
//    }
//
//    public static SessionFactory getSessionFactory() {
//        return sessionFactory;
//    }
//
//    public static void shutdown() {
//        getSessionFactory().close();
//    }
//}
package hibernate;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

public class HibernateUtil {

    private static final String DEFAULT_URL
            = "jdbc:mysql://localhost:3306/outfique?useSSL=false&allowPublicKeyRetrieval=true";

    private static final SessionFactory sessionFactory;

    static {
        try {
            Configuration configuration = new Configuration().configure("hibernate.cfg.xml");
            configuration.setProperty("hibernate.connection.url", env("OUTFIQUE_DB_URL", DEFAULT_URL));
            configuration.setProperty("hibernate.connection.username", env("OUTFIQUE_DB_USER", "root"));
            configuration.setProperty("hibernate.connection.password", requireEnv("OUTFIQUE_DB_PASSWORD"));
            sessionFactory = configuration.buildSessionFactory();
        } catch (Throwable ex) {
            System.err.println("Initial SessionFactory creation failed. " + ex);
            throw new ExceptionInInitializerError(ex);
        }
    }

    public static SessionFactory getSessionFactory() {
        return sessionFactory;
    }

    public static void shutdown() {
        getSessionFactory().close();
    }

    private static String env(String name, String fallback) {
        String value = System.getenv(name);
        return (value == null || value.isEmpty()) ? fallback : value;
    }

    private static String requireEnv(String name) {
        String value = System.getenv(name);
        if (value == null || value.isEmpty()) {
            throw new IllegalStateException("Environment variable " + name + " is not set");
        }
        return value;
    }
}