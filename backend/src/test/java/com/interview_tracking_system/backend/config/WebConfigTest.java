package com.interview_tracking_system.backend.config;

import org.junit.jupiter.api.Test;

import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit test class for {@link WebConfig}.
 */
class WebConfigTest {

    /**
     * Tests that corsConfigurer bean
     * returns a valid WebMvcConfigurer instance.
     */
    @Test
    void corsConfigurerShouldReturnWebMvcConfigurer() {

        WebConfig webConfig = new WebConfig();

        WebMvcConfigurer configurer = webConfig.corsConfigurer();

        assertNotNull(configurer);
    }
}
