import React from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ChartCard } from './components/ChartCard';
import { CustomPieChart } from './components/CustomPieChart';
import { CustomBarChart } from './components/CustomBarChart';
import { RankingChart } from './components/RankingChart';
import { PerformanceCircle } from './components/PerformanceCircle';
import { GrowthBar } from './components/GrowthBar';
import { CustomLineChart } from './components/CustomLineChart';
import { useTheme } from './context/ThemeContext';

import * as data from './data/data';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white mb-12 text-center tracking-tight">{children}</h2>
);

function App() {
  const { accentColor } = useTheme();

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen font-sans text-gray-900 dark:text-gray-100">
      <Header />
      <main className="pt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16 lg:space-y-24">
          {/* Overview Section */}
          <section id="overview" className="scroll-mt-20">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
              <div className="lg:col-span-2">
                <ChartCard title="Islamic Finance Assets in Qatar (%)" heightClass="h-96">
                  <CustomPieChart data={data.islamicFinanceAssets} />
                </ChartCard>
              </div>
              <div className="lg:col-span-3">
                <ChartCard title="Top World Islamic Banks by Assets (Billion USD)">
                  <RankingChart data={data.worldIslamicBankRanking} />
                </ChartCard>
              </div>
            </div>
          </section>

          {/* Banking Section */}
          <section id="banking" className="scroll-mt-20">
            <SectionTitle>Islamic Banking Sector</SectionTitle>
            <div className="flex flex-wrap justify-around items-center bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-2xl shadow-md mb-12">
              {data.islamicBankPerformance.map(item => (
                <PerformanceCircle key={item.name} {...item} />
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <ChartCard title="Asset Growth by Bank (%)">
                    {data.assetGrowth.map(item => <GrowthBar key={item.name} {...item} />)}
                </ChartCard>
                <ChartCard title="Deposit Growth by Bank (%)">
                    {data.depositGrowth.map(item => <GrowthBar key={item.name} {...item} />)}
                </ChartCard>
                <ChartCard title="Finance Growth by Bank (%)">
                    {data.financeGrowth.map(item => <GrowthBar key={item.name} {...item} />)}
                </ChartCard>
                <ChartCard title="Profit Growth by Bank (%)">
                    {data.profitGrowth.map(item => <GrowthBar key={item.name} name={item.name} value={item.value} />)}
                </ChartCard>
            </div>
          </section>

          {/* Insurance Section */}
          <section id="insurance" className="scroll-mt-20">
            <SectionTitle>Takaful (Islamic Insurance) Sector</SectionTitle>
            <div className="flex flex-wrap justify-around items-center bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-2xl shadow-md mb-12">
              {data.takafulPerformance.map(item => (
                <PerformanceCircle key={item.name} {...item} />
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <ChartCard title="Corporate Asset Growth (%)">
                {data.takafulAssetGrowth.map(item => <GrowthBar key={item.name} {...item} />)}
              </ChartCard>
              <ChartCard title="Policyholders' Asset Growth (%)">
                {data.policyholdersAssetGrowth.map(item => <GrowthBar key={item.name} {...item} />)}
              </ChartCard>
              <ChartCard title="Policyholders' Subscription Growth (%)">
                {data.policyholdersSubscriptionGrowth.map(item => <GrowthBar key={item.name} {...item} />)}
              </ChartCard>
              <ChartCard title="Insurance Surplus (QAR Million)">
                 {data.insuranceSurplus.map(item => <GrowthBar key={item.name} {...item} />)}
              </ChartCard>
            </div>
          </section>
          
          {/* Finance Companies Section */}
          <section id="finance-cos" className="scroll-mt-20">
            <SectionTitle>Islamic Finance Companies</SectionTitle>
             <div className="flex flex-wrap justify-around items-center bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-2xl shadow-md mb-12">
              {data.financeCompaniesPerformance.map(item => (
                <PerformanceCircle key={item.name} {...item} />
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <ChartCard title="Asset Growth (%)">
                {data.financeAssetGrowth.map(item => <GrowthBar key={item.name} {...item} />)}
              </ChartCard>
              <ChartCard title="Finance Growth (%)">
                {data.financeCoFinanceGrowth.map(item => <GrowthBar key={item.name} {...item} />)}
              </ChartCard>
              <ChartCard title="Profit (QAR Million)">
                {data.financeProfit.map(item => <GrowthBar key={item.name} {...item} />)}
              </ChartCard>
            </div>
          </section>

          {/* Investments Section */}
          <section id="investments" className="scroll-mt-20">
            <SectionTitle>Investment Sector</SectionTitle>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <ChartCard title="Investment Companies Assets (QAR Million)" heightClass="h-96">
                  <CustomBarChart data={data.investmentCompaniesAssets.map(d => ({ ...d, name: String(d.year) }))} dataKeys={[{key: 'firstInvestor', color: accentColor}, {key: 'investmentHouse', color: '#c4a25d'}]} />
              </ChartCard>
              <ChartCard title="Investment Companies Profits (QAR Million)" heightClass="h-96">
                  <CustomLineChart data={data.investmentCompaniesProfits} xAxisKey="year" dataKeys={[{key: 'firstInvestor', color: accentColor}, {key: 'investmentHouse', color: '#c4a25d'}]} />
              </ChartCard>
               <ChartCard title="Sukuk Issued by Sector (QAR Million)" className="lg:col-span-2" heightClass="h-96">
                 <CustomBarChart data={data.sukukIssued.map(d => ({ ...d, name: String(d.year) }))} dataKeys={[{key: 'government', color: accentColor}, {key: 'banks', color: '#c4a25d'}]} />
              </ChartCard>
            </div>
          </section>

          {/* Stocks Section */}
          <section id="stocks" className="scroll-mt-20">
            <SectionTitle>Stock Market Performance</SectionTitle>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <ChartCard title="Al Rayan Islamic Index Performance" heightClass="h-96">
                <CustomLineChart data={data.alRayanIndex} xAxisKey="month" dataKeys={[{key: 'price', color: accentColor}, {key: 'total', color: '#6b7280'}]} />
              </ChartCard>
              <ChartCard title="Share Price Change YTD (%)" heightClass="h-96">
                <CustomBarChart 
                  data={data.shareChange} 
                  dataKeys={[{key: 'value'}]}
                  colorByValue={{ positive: accentColor, negative: '#6b7280' }}
                />
              </ChartCard>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;