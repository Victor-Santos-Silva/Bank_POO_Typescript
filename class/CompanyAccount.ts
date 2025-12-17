import { DioAccount } from "./DioAccount";

export class CompanyAccount extends DioAccount {
  constructor(name: string, accountNumber: number) {
    super(name, accountNumber);
  }

  public getLoan = (loan: number): number => {
    if (!this.validateStatus()) {
      throw new Error("Conta inválida.");
    }

    if (loan <= 0) {
      throw new Error("Valor de empréstimo inválido.");
    }

    return this.deposit(loan);
  };
}
