/**
 * Dashboard Service
 * 
 * Manages dashboard summary, chart trends, and budget aggregation data.
 * Currently serves mock data from src/data/mockDashboardData.js.
 * 
 * TO BE CONFIRMED BY BACKEND DEVELOPER:
 * - GET /api/dashboard/summary (or equivalent endpoint)
 * - Confirmation of aggregation response structure
 */

import { mockDashboardData } from '../data/mockDashboardData';

/**
 * Fetches dashboard summary and widget metrics.
 * 
 * @returns {Promise<typeof mockDashboardData>}
 */
export const getDashboardSummary = async () => {
  // Simulating async behavior for easy swap to fetch/axios later
  return Promise.resolve({
    ...mockDashboardData,
    pieData: mockDashboardData.categorySpending,
  });
};

/**
 * Fetches budget overview metrics.
 * 
 * @returns {Promise<typeof mockDashboardData.budgetOverview>}
 */
export const getBudgetOverview = async () => {
  return Promise.resolve({ ...mockDashboardData.budgetOverview });
};

export default {
  getDashboardSummary,
  getBudgetOverview,
};
