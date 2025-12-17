import { BonnusAccount } from "./class/BonusAccount";
import { CompanyAccount } from "./class/CompanyAccount";
import { PeopleAccount } from "./class/PeopleAccount";
const companyAccount: CompanyAccount = new CompanyAccount("Bank", 20);
const peopleAccount: PeopleAccount = new PeopleAccount(1, "Victor", 10);
const bonusAccount: BonnusAccount = new BonnusAccount("Henrique", 22);

peopleAccount.deposit(100);
peopleAccount.withdraw(10);
console.log(peopleAccount);

companyAccount.deposit(100);
companyAccount.withdraw(50);
companyAccount.getLoan(500);
console.log(companyAccount);

bonusAccount.deposito(100);
console.log(bonusAccount);
