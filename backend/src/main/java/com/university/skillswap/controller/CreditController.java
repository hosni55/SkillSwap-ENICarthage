package com.university.skillswap.controller;

import com.university.skillswap.model.CreditTransaction;
import com.university.skillswap.model.User;
import com.university.skillswap.service.CreditService;
import com.university.skillswap.service.AuthenticationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/credits")
@RequiredArgsConstructor
public class CreditController {

    private final CreditService creditService;
    private final AuthenticationService authenticationService;

    @GetMapping("/history")
    public ResponseEntity<List<CreditTransaction>> getTransactionHistory() {
        User user = authenticationService.getCurrentUser();
        return ResponseEntity.ok(creditService.getTransactionHistory(user));
    }

    @GetMapping("/balance")
    public ResponseEntity<java.math.BigDecimal> getBalance() {
        User user = authenticationService.getCurrentUser();
        return ResponseEntity.ok(user.getCredits());
    }
}
