import React from 'react';
import { TrendingUp, Wallet, HandCoins, DollarSign, Building, Users, FileText, Banknote, Building2 } from 'lucide-react';

export const islamicFinanceAssets = [
  { name: 'Islamic Banks', value: 87.4 },
  { name: 'Sukuk', value: 11.2 },
  { name: 'Insurance', value: 0.8 },
  { name: 'Finance & Investment Co.', value: 0.5 },
  { name: 'Investment Funds', value: 0.1 },
];

const QIB_ICON = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJvIY8cNJk3TwWxc3DBJKTsCHmLDZYaJ3wwQ&s";
const ALRAYAN_ICON = "https://i.imgur.com/gK9pZkH.png";
const DUKHAN_ICON = "https://i.imgur.com/o2xH73W.png";
const QIIB_ICON = "https://i.imgur.com/n64L5h0.png";
const ALRAJHI_ICON = "https://i.imgur.com/831a2hS.png";
const KFH_ICON = "https://i.imgur.com/yTcr53S.png";
const DIB_ICON = "https://i.imgur.com/A6y2nB2.png";
const ALINMA_ICON = "https://i.imgur.com/C5O43e5.png";
const ADIB_ICON = "https://i.imgur.com/7s1Z2fM.png";
const ALBILAD_ICON = "https://i.imgur.com/v8T8Ez1.png";
const ALJAZIRA_ICON = "https://i.imgur.com/3hDU8bX.png";

export const worldIslamicBankRanking = [
  { name: 'Al Rajhi Bank', value: 259.8, logo: ALRAJHI_ICON },
  { name: 'Kuwait Finance House', value: 119.1, logo: KFH_ICON },
  { name: 'Dubai Islamic Bank', value: 93.9, logo: DIB_ICON },
  { name: 'Alinma Bank', value: 73.8, logo: ALINMA_ICON },
  { name: 'Abu Dhabi Islamic Bank', value: 61.5, logo: ADIB_ICON },
  { name: 'Qatar Islamic Bank', value: 55.2, logo: QIB_ICON },
  { name: 'Al Rayan Bank', value: 47, logo: ALRAYAN_ICON },
  { name: 'Bank Albilad', value: 41.3, logo: ALBILAD_ICON },
  { name: 'Bank Al Jazira', value: 39.7, logo: ALJAZIRA_ICON },
  { name: 'Dukhan Bank', value: 32.4, logo: DUKHAN_ICON },
];

export const islamicBankPerformance = [
    { name: 'Assets', value: '3.9%', icon: <TrendingUp size={24} color="white" />, color: "bg-brand-maroon" },
    { name: 'Deposits', value: '8.2%', icon: <Wallet size={24} color="white" />, color: "bg-brand-gold" },
    { name: 'Finance', value: '4.9%', icon: <HandCoins size={24} color="white" />, color: "bg-brand-gray" },
    { name: 'Revenues', value: '12.6%', icon: <Banknote size={24} color="white" />, color: "bg-brand-light-maroon" },
    { name: 'Profits', value: '6%', icon: <DollarSign size={24} color="white" />, color: "bg-brand-light-gold" },
];

export const assetGrowth = [
  { name: 'QIB', value: 6.1, icon: QIB_ICON },
  { name: 'Al Rayan', value: 4.2, icon: ALRAYAN_ICON },
  { name: 'Dukhan', value: 3.1, icon: DUKHAN_ICON },
  { name: 'QIIB', value: -2.7, icon: QIIB_ICON },
];

export const depositGrowth = [
  { name: 'Al Rayan', value: 16.1, icon: ALRAYAN_ICON },
  { name: 'Dukhan', value: 6.9, icon: DUKHAN_ICON },
  { name: 'QIIB', value: 6.3, icon: QIIB_ICON },
  { name: 'QIB', value: 3.4, icon: QIB_ICON },
];

export const financeGrowth = [
  { name: 'Dukhan', value: 11.1, icon: DUKHAN_ICON },
  { name: 'QIIB', value: 7.7, icon: QIIB_ICON },
  { name: 'QIB', value: 2.4, icon: QIB_ICON },
  { name: 'Al Rayan', value: 1.7, icon: ALRAYAN_ICON },
];

export const revenueGrowth = [
  { name: 'Al Rayan', value: 16.4 },
  { name: 'QIIB', value: 15.2 },
  { name: 'Dukhan', value: 12.2 },
  { name: 'QIB', value: 9.4 },
];

export const profitGrowth = [
  { name: 'QIIB', value: 8.2 },
  { name: 'QIB', value: 7 },
  { name: 'Al Rayan', value: 3.8 },
  { name: 'Dukhan', value: 3.1 },
];

export const takafulPerformance = [
    { name: 'Corporate Assets', value: '7.1%', icon: <Building size={24} color="white" />, color: "bg-brand-maroon" },
    { name: 'Policyholders Assets', value: '6.3%', icon: <Users size={24} color="white" />, color: "bg-brand-gold" },
    { name: 'Subscriptions', value: '18.6%', icon: <FileText size={24} color="white" />, color: "bg-brand-gray" },
    { name: 'Surpluses', value: '-26.7M', icon: <DollarSign size={24} color="white" />, color: "bg-brand-gray" },
];

export const takafulAssetGrowth = [
    { name: 'Beema', value: 14.8 },
    { name: 'Alkhaleej', value: 6.1 },
    { name: 'Islamic', value: 4.5 },
    { name: 'General Takaful', value: 0.5 },
    { name: 'Doha Takaful', value: 0.3 },
];

export const policyholdersAssetGrowth = [
    { name: 'Beema', value: 16.9 },
    { name: 'Alkhaleej', value: 8 },
    { name: 'Doha Takaful', value: 1 },
    { name: 'Islamic', value: -1.8 },
    { name: 'General Takaful', value: -2 },
];

export const policyholdersSubscriptionGrowth = [
    { name: 'Alkhaleej', value: 39.2 },
    { name: 'Beema', value: 27.2 },
    { name: 'Doha Takaful', value: 20.7 },
    { name: 'Islamic', value: 5.3 },
    { name: 'General Takaful', value: 2.5 },
];

export const insuranceSurplus = [
    { name: 'Beema', value: 27.6 },
    { name: 'Alkhaleej', value: -1.5 },
    { name: 'Doha Takaful', value: -7.8 },
    { name: 'General Takaful', value: -8.9 },
    { name: 'Islamic', value: -36.2 },
];

export const financeCompaniesPerformance = [
    { name: 'Assets', value: '0.8%', icon: <Building2 size={24} color="white" />, color: "bg-brand-maroon" },
    { name: 'Finance', value: '5.7%', icon: <HandCoins size={24} color="white" />, color: "bg-brand-gold" },
    { name: 'Revenues', value: '14.7%', icon: <Banknote size={24} color="white" />, color: "bg-brand-gray" },
    { name: 'Profits', value: '9.5%', icon: <DollarSign size={24} color="white" />, color: "bg-brand-light-maroon" },
];

export const financeAssetGrowth = [
    { name: 'Al Jazeera', value: 2.1 },
    { name: 'FFC', value: 0.6 },
    { name: 'QFH', value: -9.4 },
];

export const financeCoFinanceGrowth = [
    { name: 'Al Jazeera', value: 10.7 },
    { name: 'FFC', value: 2.2 },
    { name: 'QFH', value: -5.7 },
];

export const financeRevenueGrowth = [
    { name: 'FFC', value: 14.9 },
    { name: 'Al Jazeera', value: 14.8 },
    { name: 'QFH', value: -30.7 },
];

export const financeProfit = [
    { name: 'FFC', value: 110.9 },
    { name: 'Al Jazeera', value: 67.6 },
    { name: 'QFH', value: -12.3 },
];

export const investmentCompaniesAssets = [
  { year: 2020, firstInvestor: 450, investmentHouse: 100 },
  { year: 2021, firstInvestor: 420, investmentHouse: 110 },
  { year: 2022, firstInvestor: 430, investmentHouse: 120 },
  { year: 2023, firstInvestor: 425, investmentHouse: 125 },
  { year: 2024, firstInvestor: 440, investmentHouse: 130 },
];

export const investmentCompaniesRevenues = [
  { year: 2020, firstInvestor: 0, investmentHouse: 28 },
  { year: 2021, firstInvestor: 18, investmentHouse: 25 },
  { year: 2022, firstInvestor: 32, investmentHouse: 30 },
  { year: 2023, firstInvestor: 20, investmentHouse: 18 },
  { year: 2024, firstInvestor: 40, investmentHouse: 19 },
];

export const investmentCompaniesProfits = [
  { year: 2020, firstInvestor: -30, investmentHouse: 10 },
  { year: 2021, firstInvestor: -5, investmentHouse: 8 },
  { year: 2022, firstInvestor: 12, investmentHouse: 11 },
  { year: 2023, firstInvestor: 10, investmentHouse: -2 },
  { year: 2024, firstInvestor: 18, investmentHouse: -5 },
];

export const sukukIssued = [
  { year: 2020, government: 1000, banks: 11000 },
  { year: 2021, government: 10000, banks: 4000 },
  { year: 2022, government: 8000, banks: 1000 },
  { year: 2023, government: 9000, banks: 3000 },
  { year: 2024, government: 17000, banks: 12000 },
];

export const alRayanIndex = [
  { month: 'Dec 2023', price: 2380.80, total: 4763.91 },
  { month: 'Jan', price: 2350, total: 4800 },
  { month: 'Feb', price: 2300, total: 4820 },
  { month: 'Mar', price: 2320, total: 4780 },
  { month: 'Apr', price: 2280, total: 4750 },
  { month: 'May', price: 2250, total: 4780 },
  { month: 'Jun', price: 2260, total: 4800 },
  { month: 'Jul', price: 2280, total: 4820 },
  { month: 'Aug', price: 2300, total: 4850 },
  { month: 'Sep', price: 2280, total: 4830 },
  { month: 'Oct', price: 2270, total: 4840 },
  { month: 'Nov', price: 2280, total: 4860 },
  { month: 'Dec 2024', price: 2293.42, total: 4870.37 },
];

export const shareChange = [
  { name: 'AKTI', value: 19.562 },
  { name: 'Lesha Bank', value: 2.343 },
  { name: 'QIIB', value: 1.964 },
  { name: 'QIB', value: -0.651 },
  { name: 'Beema', value: -0.853 },
  { name: 'QIIG', value: -2.517 },
  { name: 'Dukhan Bank', value: -7.044 },
  { name: 'Al Rayan Bank', value: -7.232 },
];