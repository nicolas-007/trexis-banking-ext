export interface UiAccountMock {
  id: string;
  name: string;
  type: string;
  number: string;
  currency: string;
  balance: number;
  availableCredit?: number;
  rewardPoints?: number;
  showMessage?: boolean;
  message?: string;
}

export interface UiSectionMock {
  id: string;
  title: string;
  currency: string;
  total: number;
  accounts: UiAccountMock[];
}

export const MOCK_SECTIONS: UiSectionMock[] = [
  {
    id: 'checking-1',
    title: 'Checking',
    currency: 'USD',
    accounts: [
      { id: '1', name: 'Everyday Checking', type: 'CHECKING', number: '1234', currency: 'USD', balance: 2450.37 },
      { id: '2', name: 'Business Checking Plus', type: 'CHECKING', number: '5343', currency: 'USD', balance: 50000.00 },
      { id: '3', name: 'Stark Test Account 2', type: 'CHECKING', number: '8222', currency: 'USD', balance: 62242.84 },
      { id: '4', name: 'Stark Test Account 1', type: 'CHECKING', number: '8001', currency: 'USD', balance: 11118.98 },
    ],
    total: 125812.19,
  },
  {
    id: 'savings-1',
    title: 'Savings',
    currency: 'USD',
    accounts: [
      { id: '5', name: 'High Yield Savings', type: 'SAVINGS', number: '6677', currency: 'USD', balance: 18250.55 },
      { id: '6', name: 'Vacation Fund', type: 'SAVINGS', number: '9911', currency: 'USD', balance: 3200.00, showMessage: true, message: 'Goal reached soon' },
    ],
    total: 21450.55,
  },
  {
    id: 'credit-1',
    title: 'Credit Cards',
    currency: 'USD',
    accounts: [
      { id: '7', name: 'Rewards Visa', type: 'CREDIT_CARD', number: '4455', currency: 'USD', balance: 1250.75, availableCredit: 3750.25, rewardPoints: 12890 },
      { id: '8', name: 'Travel Mastercard', type: 'CREDIT_CARD', number: '7788', currency: 'USD', balance: 402.15, availableCredit: 4597.85, rewardPoints: 5600 },
    ],
    total: 1652.90,
  },
  {
    id: 'loans-1',
    title: 'Loans',
    currency: 'USD',
    accounts: [
      { id: '9', name: 'Business Loan', type: 'LOAN', number: '7262', currency: 'USD', balance: 70000.00 },
      { id: '10', name: 'Auto Loan', type: 'LOAN', number: '2211', currency: 'USD', balance: 14250.00 },
    ],
    total: 84250.00,
  },
  {
    id: 'invest-1',
    title: 'Investments',
    currency: 'USD',
    accounts: [
      { id: '11', name: 'Brokerage', type: 'INVESTMENT', number: '3141', currency: 'USD', balance: 256789.42 },
      { id: '12', name: 'IRA', type: 'INVESTMENT', number: '2718', currency: 'USD', balance: 94500.00 },
    ],
    total: 351289.42,
  },
];


