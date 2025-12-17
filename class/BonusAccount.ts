import { DioAccount } from "./DioAccount";

export class BonnusAccount extends DioAccount {
  constructor(name: string, accountNumber: number) {
    super(name, accountNumber);
  }

  public deposito = (value: number): number => {
    return this.deposit(value + 10);
  };
}
