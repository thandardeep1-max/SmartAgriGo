import React, { useState } from 'react';
import {
  TrendingUp,
  Calculator,
  IndianRupee,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  PieChart as PieIcon,
  CheckCircle2,
  RefreshCw,
  Info
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useLanguage } from '../context/LanguageContext';
import { useFarmData } from '../context/FarmDataContext';
import { MandiPriceItem } from '../types';

interface MarketProfitPageProps {
  onNavigate: (path: string) => void;
}

export const MarketProfitPage: React.FC<MarketProfitPageProps> = () => {
  const { t } = useLanguage();
  const { mandiPrices, profitInputs, setProfitInputs, profitBreakdown } = useFarmData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMandi, setSelectedMandi] = useState<MandiPriceItem>(mandiPrices[0]);

  const filteredMandi = mandiPrices.filter(
    (m) =>
      m.commodity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.marketName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.district.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const costBreakdownData = [
    { name: 'Labor & Farm Hands', value: profitInputs.laborCost, color: '#2d6a4f' },
    { name: 'Machinery & Tractor', value: profitInputs.machineryCost, color: '#40916c' },
    { name: 'Fertilizers & Nutrients', value: profitInputs.fertilizerCost, color: '#52b788' },
    { name: 'Irrigation & Pumping', value: profitInputs.irrigationCost, color: '#0284c7' },
    { name: 'Seeds & Sowing', value: profitInputs.seedCost, color: '#d4a373' },
    { name: 'Crop Protection & Spray', value: profitInputs.pesticideCost, color: '#e76f51' },
    { name: 'Other Expenses', value: profitInputs.otherExpenses, color: '#94a3b8' },
  ];

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>APMC Agmarknet & Economic Modeling</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {t('market_title')}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl">
              {t('market_subtitle')}
            </p>
          </div>
        </div>

        {/* Top Summary Metric Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-2xs">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
              {t('calc_total_cost')} (5 Acres)
            </span>
            <div className="text-2xl font-black text-gray-900 mt-1">
              ₹{profitBreakdown.totalCost.toLocaleString('en-IN')}
            </div>
            <span className="text-xs text-gray-500 font-medium mt-0.5 block">
              ₹{Math.round(profitBreakdown.totalCost / profitInputs.farmArea).toLocaleString('en-IN')}/acre
            </span>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-2xs">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
              {t('calc_gross_revenue')}
            </span>
            <div className="text-2xl font-black text-emerald-800 mt-1">
              ₹{profitBreakdown.grossRevenue.toLocaleString('en-IN')}
            </div>
            <span className="text-xs text-emerald-700 font-medium mt-0.5 block">
              {profitBreakdown.expectedYieldQuintals} Quintals Total Yield
            </span>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-emerald-300 bg-emerald-50/40 shadow-2xs">
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              {t('calc_net_profit')}
            </span>
            <div className="text-2xl font-black text-emerald-800 mt-1">
              ₹{profitBreakdown.netProfit.toLocaleString('en-IN')}
            </div>
            <span className="text-xs text-emerald-700 font-bold mt-0.5 block">
              ₹{Math.round(profitBreakdown.profitPerAcre).toLocaleString('en-IN')} / Acre Net
            </span>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-2xs">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
              {t('calc_roi')}
            </span>
            <div className="text-2xl font-black text-gray-900 mt-1">
              {profitBreakdown.roiPercentage}%
            </div>
            <span className="text-xs text-gray-500 font-medium mt-0.5 block">
              High Return on Agricultural Capital
            </span>
          </div>
        </div>

        {/* Section 1: Live Mandi Rates Explorer */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">
                {t('live_mandi_prices')}
              </h3>
              <p className="text-xs text-gray-500">
                Click any commodity row to inspect historical 7-day price trajectory
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Mandi or Crop..."
                className="w-full pl-9.5 pr-4 py-2 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
              />
            </div>
          </div>

          {/* Mandi Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="pb-3 px-2">Commodity</th>
                  <th className="pb-3 px-2">APMC Market</th>
                  <th className="pb-3 px-2">District / State</th>
                  <th className="pb-3 px-2">Modal Price</th>
                  <th className="pb-3 px-2">Price Trend</th>
                  <th className="pb-3 px-2">Last Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-800">
                {filteredMandi.map((item) => {
                  const isSelected = selectedMandi.id === item.id;
                  const isPositive = item.priceChange >= 0;

                  return (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedMandi(item)}
                      className={`cursor-pointer transition hover:bg-emerald-50/70 ${
                        isSelected ? 'bg-emerald-50/90 font-bold text-emerald-950' : ''
                      }`}
                    >
                      <td className="py-3 px-2">
                        <span className="font-bold text-gray-900 block">{item.commodity}</span>
                        <span className="text-[10px] text-gray-400">{item.variety}</span>
                      </td>
                      <td className="py-3 px-2 font-semibold text-gray-800">{item.marketName}</td>
                      <td className="py-3 px-2 text-gray-500">{item.district}, {item.state}</td>
                      <td className="py-3 px-2 text-sm font-black text-gray-900">
                        ₹{item.modalPrice.toLocaleString('en-IN')} <span className="text-[10px] font-normal text-gray-400">/ qtl</span>
                      </td>
                      <td className="py-3 px-2">
                        <span
                          className={`inline-flex items-center space-x-1 font-bold text-xs ${
                            isPositive ? 'text-emerald-700' : 'text-red-600'
                          }`}
                        >
                          {isPositive ? (
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          ) : (
                            <ArrowDownRight className="w-3.5 h-3.5" />
                          )}
                          <span>{item.priceChange > 0 ? `+${item.priceChange}` : item.priceChange}%</span>
                        </span>
                      </td>
                      <td className="py-3 px-2 text-gray-400 text-[11px]">{item.lastUpdated}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Selected Commodity Historical Chart */}
          <div className="pt-6 border-t border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                7-Day Mandi Price Trend: {selectedMandi.commodity} ({selectedMandi.marketName})
              </h4>
              <span className="text-xs font-bold text-emerald-700">
                Current: ₹{selectedMandi.modalPrice} / Quintal
              </span>
            </div>

            <div className="h-56 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={selectedMandi.historicalTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis domain={['auto', 'auto']} stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f2d1e',
                      color: '#fff',
                      borderRadius: '12px',
                      border: 'none',
                      fontSize: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="price"
                    name="Rate (₹/Quintal)"
                    stroke="#2d6a4f"
                    strokeWidth={3}
                    dot={{ fill: '#2d6a4f', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Section 2: Interactive Farm Profit Calculator */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <h3 className="font-bold text-gray-900 text-lg flex items-center space-x-2">
                <Calculator className="w-5 h-5 text-emerald-700" />
                <span>{t('profit_calculator')}</span>
              </h3>
              <p className="text-xs text-gray-500">
                Adjust input costs and market prices to compute exact per-acre profitability
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input Sliders & Fields (Left 7 Cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {t('input_farm_area')}
                </label>
                <input
                  type="number"
                  value={profitInputs.farmArea}
                  onChange={(e) => setProfitInputs({ ...profitInputs, farmArea: +e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {t('input_expected_yield')}
                </label>
                <input
                  type="number"
                  value={profitInputs.expectedYieldPerAcre}
                  onChange={(e) => setProfitInputs({ ...profitInputs, expectedYieldPerAcre: +e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {t('input_selling_price')}
                </label>
                <input
                  type="number"
                  value={profitInputs.expectedSellingPricePerQuintal}
                  onChange={(e) => setProfitInputs({ ...profitInputs, expectedSellingPricePerQuintal: +e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {t('input_labor_cost')}
                </label>
                <input
                  type="number"
                  value={profitInputs.laborCost}
                  onChange={(e) => setProfitInputs({ ...profitInputs, laborCost: +e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {t('input_machinery_cost')}
                </label>
                <input
                  type="number"
                  value={profitInputs.machineryCost}
                  onChange={(e) => setProfitInputs({ ...profitInputs, machineryCost: +e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {t('input_fertilizer_cost')}
                </label>
                <input
                  type="number"
                  value={profitInputs.fertilizerCost}
                  onChange={(e) => setProfitInputs({ ...profitInputs, fertilizerCost: +e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {t('input_irrigation_cost')}
                </label>
                <input
                  type="number"
                  value={profitInputs.irrigationCost}
                  onChange={(e) => setProfitInputs({ ...profitInputs, irrigationCost: +e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {t('input_seed_cost')}
                </label>
                <input
                  type="number"
                  value={profitInputs.seedCost}
                  onChange={(e) => setProfitInputs({ ...profitInputs, seedCost: +e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                />
              </div>
            </div>

            {/* Visual Expense Breakdown Chart (Right 5 Cols) */}
            <div className="lg:col-span-5 bg-gray-50 rounded-3xl p-6 border border-gray-200/80 flex flex-col justify-between">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Production Expense Distribution
              </h4>

              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={costBreakdownData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={65}
                      innerRadius={40}
                    >
                      {costBreakdownData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f2d1e',
                        color: '#fff',
                        borderRadius: '12px',
                        fontSize: '11px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Economic Summary */}
              <div className="space-y-2 pt-4 border-t border-gray-200 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Gross Crop Revenue:</span>
                  <span className="font-bold text-gray-900">₹{profitBreakdown.grossRevenue.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Total Input Expenses:</span>
                  <span className="font-bold text-red-600">- ₹{profitBreakdown.totalCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-emerald-800 pt-1 border-t border-gray-200">
                  <span>Net Estimated Profit:</span>
                  <span>₹{profitBreakdown.netProfit.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
