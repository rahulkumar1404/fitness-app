package com.fitness.gateway.user;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;
import reactor.core.publisher.Mono;

@Service
@Slf4j
@RequiredArgsConstructor
public class UserService {
    private final WebClient userServiceWebClient;


    public Mono<Boolean> validateUser(String userId) {
        log.info("Calling User Validation API for userId: {}",userId);
        return userServiceWebClient.get()
                .uri("/api/users/{userId}/validate", userId)
                .retrieve()
                .bodyToMono(Boolean.class)
                .onErrorResume(WebClientResponseException.class,e->{
                   if(e.getStatusCode()== HttpStatus.NOT_FOUND)
                       return Mono.error(new RuntimeException("User not found with ID: " + userId));
                   else if(e.getStatusCode()== HttpStatus.BAD_REQUEST)
                       return Mono.error(new RuntimeException("Invalid user ID: " + userId));
                   else {
                       log.error("Error validating user with ID: {}. Status code: {}, Response body: {}", userId, e.getStatusCode(), e.getResponseBodyAsString());
                       return Mono.error(new RuntimeException("Error validating user with ID: " + userId));
                   }
                });
    }

    public Mono<UserResponse> registerUser(RegisterRequest request){
        log.info("Calling User Registration API for email: {}",request.getEmail());
        return userServiceWebClient.post()
                .uri("/api/users/register")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(UserResponse.class)
                .onErrorResume(WebClientResponseException.class,e->{
                   if(e.getStatusCode() == HttpStatus.BAD_REQUEST)
                       return Mono.error(new RuntimeException("Invalid registration request: " + e.getResponseBodyAsString()));
                   else {
                       log.error("Error registering user with email: {}. Status code: {}, Response body: {}", request.getEmail(), e.getStatusCode(), e.getResponseBodyAsString());
                       return Mono.error(new RuntimeException("Error registering user with email: " + request.getEmail()));
                   }
                });
    }

}
