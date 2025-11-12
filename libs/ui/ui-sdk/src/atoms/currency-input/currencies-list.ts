export interface TxbCurrencyOption {
  code: string;        // 'USD'
  symbol: string;      // '$'
  name?: string;       // 'US Dollar'
  codeWithSymbol?: string; // 'USD • $'
}

/** Minimal default set; extend as needed */
export const UpdatedCurrencyList: TxbCurrencyOption[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar', codeWithSymbol: 'USD • $' },
  // { code: 'EUR', symbol: '€', name: 'Euro',      codeWithSymbol: 'EUR • €' },
  // { code: 'GBP', symbol: '£', name: 'Pound',     codeWithSymbol: 'GBP • £' },
];

