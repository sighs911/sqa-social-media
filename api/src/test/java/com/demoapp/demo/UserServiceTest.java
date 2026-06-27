package com.demoapp.demo;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.Test;

import com.demoapp.demo.repository.UserRepository;
import com.demoapp.demo.service.UserService;

public class UserServiceTest {

    private final UserRepository repository = mock(UserRepository.class);
    private final UserService service = new UserService(repository);

    @Test
    void emailDeveConterEnderecoEDominio() {
        assertFalse(service.isEmailValid("@"));
    }

    @Test
    void deveValidarEmailCorreto() {
        assertTrue(service.isEmailValid("igor_kuroda@hotmail.com"));
    }

    @Test
    void deveValidarSenhaForte() {
        assertTrue(service.isPasswordValid("Knhj++@123--"));
    }
}

//O sistema deve permitir que um novo usuário se cadastre com um e-mail válido e uma senha forte.
//A senha deve atender aos seguintes critérios: mínimo 8 caracteres, 1 letra maiúscula
//1 letra minúscula, 1 número e 1 caractere especial.
