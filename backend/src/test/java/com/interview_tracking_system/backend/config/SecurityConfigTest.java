package com.interview_tracking_system.backend.config;

import com.interview_tracking_system.backend.security.CustomUserDetailsService;
import com.interview_tracking_system.backend.security.JwtAuthFilter;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

/**
 * Unit test class for {@link SecurityConfig}.
 */
class SecurityConfigTest {

    /**
     * Mocked JWT authentication filter.
     */
    private JwtAuthFilter jwtAuthFilter;

    /**
     * Mocked custom user details service.
     */
    private CustomUserDetailsService userDetailsService;

    /**
     * SecurityConfig instance under test.
     */
    private SecurityConfig securityConfig;

    /**
     * Initializes mocks before each test.
     */
    @BeforeEach
    void setUp() {

        jwtAuthFilter = mock(JwtAuthFilter.class);
        userDetailsService = mock(CustomUserDetailsService.class);

        securityConfig = new SecurityConfig(
                jwtAuthFilter,
                userDetailsService);
    }

    /**
     * Tests password encoder bean creation.
     */
    @Test
    void passwordEncoderShouldReturnBCryptPasswordEncoder() {

        PasswordEncoder encoder = securityConfig.passwordEncoder();

        assertNotNull(encoder);

        assertInstanceOf(
                BCryptPasswordEncoder.class,
                encoder);

        assertTrue(
                encoder.matches(
                        "test123",
                        encoder.encode("test123")));
    }

    /**
     * Tests authentication provider bean creation.
     */
    @Test
    void authenticationProviderShouldReturnProvider() {

        AuthenticationProvider provider = securityConfig.authenticationProvider();

        assertNotNull(provider);
    }

    /**
     * Tests authentication manager bean creation.
     *
     * @throws Exception if authentication manager creation fails
     */
    @Test
    void authenticationManagerShouldReturnManager()
            throws Exception {

        AuthenticationConfiguration configuration = mock(AuthenticationConfiguration.class);

        AuthenticationManager manager = mock(AuthenticationManager.class);

        when(configuration.getAuthenticationManager())
                .thenReturn(manager);

        AuthenticationManager result = securityConfig.authenticationManager(configuration);

        assertNotNull(result);

        assertEquals(manager, result);

        verify(configuration)
                .getAuthenticationManager();
    }

    /**
     * Tests CORS configuration settings.
     */
    @Test
    void corsConfigurationSourceShouldContainAllowedCorsSettings() {

        CorsConfigurationSource source = securityConfig.corsConfigurationSource();

        MockHttpServletRequest request = new MockHttpServletRequest();

        request.setRequestURI("/api/test");
        request.setMethod("GET");

        CorsConfiguration config = source.getCorsConfiguration(request);

        assertNotNull(config);

        assertTrue(
                config.getAllowedOrigins()
                        .contains("http://localhost:3000"));

        assertTrue(
                config.getAllowedOrigins()
                        .contains("http://127.0.0.1:5500"));

        assertTrue(
                config.getAllowedOrigins()
                        .contains("http://127.0.0.1:5501"));

        assertTrue(
                config.getAllowedOrigins()
                        .contains("http://localhost:5501"));

        assertTrue(config.getAllowedMethods().contains("GET"));
        assertTrue(config.getAllowedMethods().contains("POST"));
        assertTrue(config.getAllowedMethods().contains("PUT"));
        assertTrue(config.getAllowedMethods().contains("PATCH"));
        assertTrue(config.getAllowedMethods().contains("DELETE"));
        assertTrue(config.getAllowedMethods().contains("OPTIONS"));

        assertTrue(config.getAllowedHeaders().contains("*"));

        assertEquals(
                Boolean.TRUE,
                config.getAllowCredentials());
    }

}
