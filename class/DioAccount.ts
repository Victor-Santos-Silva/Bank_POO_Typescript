export abstract class DioAccount {
  private readonly name: string;
  private readonly accountNumber: number;
  private balance: number = 0;
  private status: boolean = true;

  constructor(name: string, accountNumber: number) {
    this.name = name;
    this.accountNumber = accountNumber;
  }

  public setName = (name: string): string => {
    return name;
  };

  public getName = (): string => {
    return this.name;
  };

  public deposit = (deposit: number): number => {
    if (deposit <= 0) {
      throw new Error("Valor inválido para depósito.");
    }

    const newDeposit = (this.balance += deposit);

    return newDeposit;
  };

  public withdraw = (withdraw: number): number => {
    if (withdraw > this.balance) {
      throw new Error("Saldo insuficiente.");
    }

    if (withdraw <= 0) {
      throw new Error("Valor inválido para saque.");
    }

    if (!this.validateStatus()) {
      throw new Error("Conta inválida.");
    }

    const newWithdraw = (this.balance -= withdraw);

    return newWithdraw;
  };

  public getBalance = (): void => {
    console.log(this.balance);
  };

  public validateStatus = (): boolean => {
    if (this.status) {
      return this.status;
    }

    throw new Error("Conta inválida");
  };
}
