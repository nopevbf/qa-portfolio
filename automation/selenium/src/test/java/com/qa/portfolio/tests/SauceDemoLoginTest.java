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
    @DisplayName("SEL-01: standard user reaches inventory page")
    void standardUserLogsIn() {
        loginPage.open();
        loginPage.login("standard_user", "secret_sauce");
        assertTrue(driver.getCurrentUrl().contains("inventory.html"));
    }

    @Test
    @DisplayName("SEL-02: locked-out user sees lock error")
    void lockedOutUserIsBlocked() {
        loginPage.open();
        loginPage.login("locked_out_user", "secret_sauce");
        assertTrue(loginPage.getErrorText().contains("Sorry, this user has been locked out."));
    }

    @Test
    @DisplayName("SEL-03: invalid credentials show auth error")
    void invalidCredentialsAreRejected() {
        loginPage.open();
        loginPage.login("synthetic_invalid_user", "invalid_pass_000");
        assertTrue(loginPage.getErrorText().contains("Username and password do not match"));
    }
}
