/**
 * Analytics Service
 * 
 * Provides financial trends, category breakdowns, daily averages, and periodic aggregations.
 * Currently serves structured mock analytics data from src/data/mockAnalyticsData.js.
 * 
 * TO BE CONFIRMED BY BACKEND DEVELOPER:
 * - GET /api/analytics?period={7Days|30Days|thisMonth|lastMonth}
 * - Backend response contract for charts and aggregates
 */

import { mockAnalyticsData } from '../data/mockAnalyticsData.js';

/**
 * Returns the number of days for the selected date range.
 * 
 * @param {'7 Days' | '30 Days' | 'This Month' | 'Last Month'} period 
 * @returns {number}
 */
export const getDaysInPeriod = (period) => {
  switch (period) {
    case '7 Days':
      return 7;
    case '30 Days':
      return 30;
    case 'This Month':
      // September 2026 has 30 days
      return 30;
    case 'Last Month':
      // August 2026 has 31 days
      return 31;
    default:
      return 30;
  }
};

/**
 * Normalizes analytics data to guarantee mathematical consistency:
 * 1. Category spending amounts add up to displayed total spent.
 * 2. Category percentages are derived from category amounts and total spent.
 * 3. Net savings equals total income minus total expenses.
 * 4. Daily average is calculated consistently for the selected date range.
 * 
 * @param {object} rawData 
 * @param {'7 Days' | '30 Days' | 'This Month' | 'Last Month'} period 
 * @returns {object} Mathematically verified analytics data
 */
export const normalizeAnalyticsData = (rawData, period = 'This Month') => {
  if (!rawData) return rawData;

  const days = getDaysInPeriod(period);
  const totalIncome = Number(rawData.totalIncome) || 0;

  // 1. Ensure totalSpent matches the sum of category spending if categories exist
  let totalSpent = Number(rawData.totalSpent) || 0;
  if (Array.isArray(rawData.spendingByCategory) && rawData.spendingByCategory.length > 0) {
    const categorySum = rawData.spendingByCategory.reduce(
      (sum, cat) => sum + (Number(cat.amount) || 0),
      0
    );
    // If there is any discrepancy, synchronize totalSpent to match category sum
    if (categorySum > 0) {
      totalSpent = categorySum;
    }
  }

  // 2. Category percentages are calculated from their amounts and the total
  const spendingByCategory = (rawData.spendingByCategory || []).map((cat) => {
    const amount = Number(cat.amount) || 0;
    const percentage = totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0;
    return {
      ...cat,
      amount,
      percentage,
    };
  });

  // 3. Net savings equals total income minus total expenses
  const netSavings = totalIncome - totalSpent;
  const savingsPercent = totalIncome > 0 ? Math.round((netSavings / totalIncome) * 100) : 0;
  const savingsSubtext = `${savingsPercent}% of total income`;

  // 4. Daily average is calculated consistently for the selected date range
  const dailyAverage = days > 0 ? Math.round(totalSpent / days) : 0;

  return {
    ...rawData,
    totalSpent,
    totalIncome,
    netSavings,
    savingsSubtext,
    dailyAverage,
    spendingByCategory,
  };
};

/**
 * Retrieves analytics overview data for the given date range.
 * 
 * @param {'7 Days' | '30 Days' | 'This Month' | 'Last Month'} period 
 * @returns {Promise<ReturnType<typeof normalizeAnalyticsData>>}
 */
export const getAnalyticsData = async (period = 'This Month') => {
  const raw = mockAnalyticsData[period] || mockAnalyticsData['This Month'];
  const normalized = normalizeAnalyticsData(raw, period);
  return Promise.resolve(normalized);
};

export default {
  getAnalyticsData,
  normalizeAnalyticsData,
  getDaysInPeriod,
};
