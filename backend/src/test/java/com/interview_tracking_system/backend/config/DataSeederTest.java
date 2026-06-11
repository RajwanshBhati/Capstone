package com.interview_tracking_system.backend.config;

import com.interview_tracking_system.backend.entity.User;
import com.interview_tracking_system.backend.enums.Role;
import com.interview_tracking_system.backend.enums.UserStatus;
import com.interview_tracking_system.backend.repository.UserRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.mockito.ArgumentCaptor;

import org.springframework.boot.ApplicationArguments;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

/**
 * Unit test class for {@link DataSeeder}.
 */
class DataSeederTest {

    /**
     * Mocked user repository.
     */
    private UserRepository userRepository;

    /**
     * Mocked password encoder.
     */
    private PasswordEncoder passwordEncoder;

    /**
     * DataSeeder instance under test.
     */
    private DataSeeder dataSeeder;

    /**
     * Initializes mocks and test data before each test.
     */
    @BeforeEach
    void setUp() {

        userRepository = mock(UserRepository.class);
        passwordEncoder = mock(PasswordEncoder.class);

        dataSeeder = new DataSeeder(userRepository, passwordEncoder);

        ReflectionTestUtils.setField(dataSeeder, "hrEmail", "hr@test.com");
        ReflectionTestUtils.setField(dataSeeder, "hrPassword", "password123");
        ReflectionTestUtils.setField(dataSeeder, "hrName", "Default HR");
    }

    /**
     * Tests that seeding is skipped
     * when HR user already exists.
     */
    @Test
    void runShouldSkipSeedingWhenHrAlreadyExists() {

        when(userRepository.existsByEmail("hr@test.com"))
                .thenReturn(true);

        dataSeeder.run(mock(ApplicationArguments.class));

        verify(userRepository)
                .existsByEmail("hr@test.com");

        verify(userRepository, never())
                .save(any(User.class));

        verify(passwordEncoder, never())
                .encode(anyString());
    }

    /**
     * Tests that a default HR user
     * is created when not present.
     */
    @Test
    void runShouldCreateDefaultHrWhenHrDoesNotExist() {

        when(userRepository.existsByEmail("hr@test.com"))
                .thenReturn(false);

        when(passwordEncoder.encode("password123"))
                .thenReturn("encodedPassword");

        dataSeeder.run(mock(ApplicationArguments.class));

        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);

        verify(userRepository).save(captor.capture());

        User savedUser = captor.getValue();

        assertEquals("Default HR", savedUser.getName());
        assertEquals("hr@test.com", savedUser.getEmail());
        assertEquals("0000000000", savedUser.getMobile());
        assertEquals("encodedPassword", savedUser.getPassword());
        assertEquals(Role.HR, savedUser.getRole());
        assertEquals(UserStatus.ACTIVE, savedUser.getStatus());
    }
}
