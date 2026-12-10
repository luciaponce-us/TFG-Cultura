import { CustomButton } from "@/modules/core/components";
import { useState } from "react";
import { useCreateLoan } from "../hooks/useCreateLoan";
import type { LoanCreateRequest, LoanItemType, LoanResponse } from "../types";
import { CreatedLoanDialog } from "./CreatedLoanDialog";

interface CreateLoanButtonProps {
  itemId: string;
  itemType: LoanItemType;
  loanAvailable: boolean;
  hideBelow?: string;
  hideFrom?: string;
}

export function CreateLoanButton({
  itemId,
  itemType,
  loanAvailable,
  hideBelow,
  hideFrom,
}: CreateLoanButtonProps) {
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const [loan, setLoan] = useState<LoanResponse>();

  const request: LoanCreateRequest = { itemId, itemType };
  const { mutate: createLoan, isPending: creating } = useCreateLoan(request);

  function handleCreateLoan() {
    setLoan(undefined);
    setIsSuccessDialogOpen(true);
    createLoan(undefined, {
      onSuccess: (createdLoan) => {
        if (!createdLoan) {
          setIsSuccessDialogOpen(false);
          return;
        }
        setLoan(createdLoan);
      },
      onError: () => setIsSuccessDialogOpen(false),
    });
  }

  const message = loanAvailable
    ? "Solicitar préstamo"
    : "Préstamo no disponible";

  return (
    <>
      <CustomButton
        onClick={handleCreateLoan}
        w="fit-content"
        disabled={!loanAvailable}
        loading={creating}
        hideBelow={hideBelow}
        hideFrom={hideFrom}
      >
        {message}
      </CustomButton>
      {isSuccessDialogOpen && (
        <CreatedLoanDialog
          isOpen={isSuccessDialogOpen}
          setIsOpen={setIsSuccessDialogOpen}
          loan={loan}
        />
      )}
    </>
  );
}
