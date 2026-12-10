package com.tfg.cultura.api.loans.service;

import static com.tfg.cultura.api.core.utils.LoggerSanitizer.sanitize;

import com.tfg.cultura.api.core.exception.NotFoundException;
import com.tfg.cultura.api.core.exception.UnathenticatedException;
import com.tfg.cultura.api.core.exception.UnauthorizedException;
import com.tfg.cultura.api.loans.model.Loan;
import com.tfg.cultura.api.loans.model.enumerators.LoanStatus;
import com.tfg.cultura.api.loans.repository.LoanRepository;
import com.tfg.cultura.api.users.jwt.CustomUserDetailsService;
import com.tfg.cultura.api.users.service.UserService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LoanDeleteService extends LoanService {

	public LoanDeleteService(LoanRepository loanRepository, CustomUserDetailsService userDetailsService,
			UserService userService) {
		super(loanRepository, userDetailsService, userService);
	}

	@Transactional
	public void deleteLoan(String loanCode) throws NotFoundException, UnauthorizedException, UnathenticatedException {
		String sanitizedCode = sanitize(loanCode);
		Loan loan = findLoanByCode(sanitizedCode);
		if (!currentUserIsAdmin()) {
			LoanStatus status = loan.getStatus();
			boolean isValidStatus = status == LoanStatus.CANCELLED || status == LoanStatus.REJECTED;
			if (!isValidStatus) {
				throw new UnauthorizedException("No se puede eliminar un préstamo que no esté cancelado o rechazado.");
			}
		}

		loanRepository.delete(loan);
		logger.info("Préstamo {} eliminado por el usuario {}", sanitizedCode,
				userDetailsService.getCurrentUserDetails().getId());
	}
}
