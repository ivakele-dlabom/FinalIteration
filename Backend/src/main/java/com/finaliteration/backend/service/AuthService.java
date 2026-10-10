package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.AuthResponse;
import com.finaliteration.backend.dto.LoginRequest;
import com.finaliteration.backend.dto.RegisterRequest;
import com.finaliteration.backend.model.LifeList;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.UserRepository;
import com.finaliteration.backend.repository.LifeListRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final LifeListRepository lifeListRepository;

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
        LifeList lifeList = new LifeList();
        lifeList.setUserID(user);
        lifeListRepository.save(lifeList);

        String token = jwtService.generateTokenWithEmail(user.getEmail());

        return AuthResponse.builder()
                .userId(user.getUserId())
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
                .userId(user.getUserId())
                .token(token)
                .username(user.getUsername())
                .email(user.getEmail())
                .userRole(user.getUserRole())
                .build();
    }
}
