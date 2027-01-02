package com.verzalo.bank.shared;

import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ApiExceptionHandler {

	@ExceptionHandler(ApiException.class)
	ResponseEntity<ProblemDetail> handleApiException(ApiException exception) {
		ProblemDetail problem = ProblemDetail.forStatusAndDetail(
				exception.status(), exception.getMessage());
		problem.setTitle(exception.status().getReasonPhrase());
		return ResponseEntity.status(exception.status()).body(problem);
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	ResponseEntity<ProblemDetail> handleValidation(MethodArgumentNotValidException exception) {
		String detail = exception.getBindingResult().getFieldErrors().stream()
				.findFirst()
				.map(error -> error.getDefaultMessage())
				.orElse("La solicitud contiene datos inválidos.");
		ProblemDetail problem = ProblemDetail.forStatusAndDetail(
				org.springframework.http.HttpStatus.BAD_REQUEST, detail);
		problem.setTitle("Solicitud inválida");
		return ResponseEntity.badRequest().body(problem);
	}
}
