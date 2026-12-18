package com.qa.portfolio.tests;

import static org.junit.jupiter.api.Assertions.assertTrue;

import com.qa.portfolio.pages.LoginPage;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

/**
 * Selenium WebDriver + JUnit 5 UI tests against SauceDemo public demo app.
 * Uses only publicly documented demo credentials and synthetic invalid inputs.
 */
public class SauceDemoLoginTest {
    private WebDriver driver;
    private LoginPage loginPage;

    @BeforeEach
    void setUp() {
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new", "--no-sandbox", "--disable-dev-shm-usage");
        driver = new ChromeDriver(options);
        loginPage = new LoginPage(driver);
    }

    @AfterEach
    void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }

    @Test
    @DisplayName("SEL-01: Standard demo user logs in and lands on Inventory page")
    void shouldLoginWithValidDemoCredentials() {
        loginPage.open();
        loginPage.login("standard_user", "secret_sauce");
        assertTrue(driver.getCurrentUrl().contains("inventory.html"),
                "Expected redirect to inventory.html after valid login");
    }

    @Test
    @DisplayName("SEL-02: Locked-out demo user receives account lock error")
    void shouldRejectLockedOutDemoUser() {
        loginPage.open();
        loginPage.login("locked_out_user", "secret_sauce");
        assertTrue(loginPage.getErrorText().contains("Sorry, this user has been locked out."),
                "Expected locked-out error banner");
    }

    @Test
    @DisplayName("SEL-03: Synthetic invalid credentials trigger authentication error")
    void shouldRejectInvalidSyntheticCredentials() {
        loginPage.open();
        loginPage.login("synthetic_invalid_user", "invalid_pass_000");
        assertTrue(loginPage.getErrorText().contains("Username and password do not match"),
                "Expected invalid credentials error message");
    }
}
