package com.demoapp.demo;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.Test;
import org.springframework.http.ResponseEntity;

import com.demoapp.demo.controller.AuthController;
import com.demoapp.demo.dto.ErrorResponse;
import com.demoapp.demo.dto.UserDTO;
import com.demoapp.demo.model.User;
import com.demoapp.demo.service.UserService;

public class AuthControllerTest {

    @Test
    void deveRetornarMensagemEmailJaCadastrado() {

        UserService service = mock(UserService.class);

        when(service.isEmailValid(anyString()))
                .thenReturn(true);

        when(service.isPasswordValid(anyString()))
                .thenReturn(true);

        when(service.findByEmail(anyString()))
                .thenReturn(new User());

        AuthController controller =
                new AuthController(service);

        UserDTO dto = new UserDTO();
        dto.setEmail("teste@email.com");
        dto.setPassword("Senha123@");

        ResponseEntity<?> response =
                controller.signup(dto);

        ErrorResponse error =
                (ErrorResponse) response.getBody();

        assertEquals(
                "E-mail já cadastrado",
                error.getMessage()
        );
    }
}

//O sistema deve exibir a mensagem de erro “E-mail já cadastrado” caso o e-mail informado já exista
//na base de dados.
