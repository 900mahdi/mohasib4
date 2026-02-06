
export enum Role {
  MERCHANT = 'MERCHANT',
  ACCOUNTANT = 'ACCOUNTANT'
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  rate: number; // Rate relative to base currency
}

export interface Debt {
  id: string;
  amount: number;
  description: string;
  isDoubtful: boolean; // Mashkook fih
}

export interface FinancialYearData {
  totalIncome: number;
  personalExpenses: number;
  generalExpenses: number;
  workerWages: number;
  cashInHand: number;
  inventoryValue: number;
  inventoryCurrency: string;
  inventoryExchangeRate: number;
  debtsToUs: Debt[];
  debtsByUs: Debt[];
  goldPricePerGram: number; // 24k
}

export interface CalculationResults {
  netProfit: number;
  zakatBase: number;
  zakatDue: number;
  nisabValue: number;
  isZakatRequired: boolean;
  expenseRatio: number;
}
