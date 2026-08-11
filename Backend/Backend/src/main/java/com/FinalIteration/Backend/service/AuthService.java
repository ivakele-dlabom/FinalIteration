<<<<<<< HEAD
package com.FinalIteration.Backend.Service;

=======
package com.FinalIteration.Backend.service;
import com.FinalIteration.Backend.repository.UserRepository;
import com.FinalIteration.Backend.dto.AuthResponse;
import com.FinalIteration.Backend.dto.LoginRequest;
import com.FinalIteration.Backend.dto.RegisterRequest;
import com.FinalIteration.Backend.Model.User;
import com.FinalIteration.Backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
>>>>>>> a8177f52aa18fbbe898ba066fbe7f1bd55afbda1
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.FinalIteration.Backend.Model.User;
import com.FinalIteration.Backend.Repository.UserRepository;
import com.FinalIteration.Backend.dto.AuthResponse;
import com.FinalIteration.Backend.dto.LoginRequest;
import com.FinalIteration.Backend.dto.RegisterRequest;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final com.FinalIteration.Backend.Service.JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username is already taken");
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email is already in use");
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .userPassword(passwordEncoder.encode(request.getPassword()))
                .userRole("USER")
                .build();

        userRepository.save(user);

        String token = jwtService.generateTokenWithEmail(user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .username(user.getUsername())
                .email(user.getEmail())
                .userRole(user.getUserRole())
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtService.generateTokenWithEmail(user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .username(user.getUsername())
                .email(user.getEmail())
                .userRole(user.getUserRole())
                .build();
    }
}
