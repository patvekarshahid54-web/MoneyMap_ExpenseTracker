/**
 * Budget Service
 * 
 * Manages monthly budget targets and category-level spending limits.
 * Currently serves and mutates in-memory data seeded from src/data/mockBudgetData.js.
 * 
 * TO BE CONFIRMED BY BACKEND DEVELOPER:
 * - GET    /api/budgets?month={month}
 * - POST   /api/budgets/monthly
 * - POST   /api/budgets/category
 * - PUT    /api/budgets/category/:id
 */

import { mockBudgetData } from '../data/mockBudgetData.js';

// In-memory cache for session updates (set budget, add category, edit category)
let inMemoryBudgets = JSON.parse(JSON.stringify(mockBudgetData));

/**
 * Returns icon config (component name, background, color) for a category.
 * 
 * @param {string} categoryName 
 * @returns {{ iconKey: string, iconBg: string, iconColor: string }}
 */
export const getBudgetCategoryTheme = (categoryName = '') => {
  const norm = categoryName.toLowerCase().trim();

  if (norm.includes('food') || norm.includes('dining')) {
    return { iconKey: 'food', iconBg: '#FEF3C7', iconColor: '#D97706' };
  }
  if (norm.includes('hostel') || norm.includes('rent') || norm.includes('housing')) {
    return { iconKey: 'hostel', iconBg: '#F3E8FF', iconColor: '#8B5CF6' };
  }
  if (norm.includes('transport') || norm.includes('commute')) {
    return { iconKey: 'transport', iconBg: '#E0F2FE', iconColor: '#0284C7' };
  }
  if (norm.includes('education') || norm.includes('books') || norm.includes('course')) {
    return { iconKey: 'education', iconBg: '#D1FAE5', iconColor: '#10B981' };
  }
  if (norm.includes('shopping')) {
    return { iconKey: 'shopping', iconBg: '#FCE7F3', iconColor: '#EC4899' };
  }
  if (norm.includes('health') || norm.includes('medicine')) {
    return { iconKey: 'health', iconBg: '#FEE2E2', iconColor: '#DC2626' };
  }
  return { iconKey: 'other', iconBg: '#F1F5F9', iconColor: '#64748B' };
};

/**
 * Normalizes budget metrics to guarantee mathematical consistency:
 * - totalSpent = sum of category spent amounts
 * - remaining = totalBudget - totalSpent
 * - percentageUsed = (totalSpent / totalBudget) * 100
 * - category remaining and percentage
 * 
 * @param {object} budget 
 * @returns {object}
 */
export const normalizeBudgetData = (budget) => {
  if (!budget) return null;

  const categories = (budget.categories || []).map((cat) => {
    const spent = Number(cat.spent) || 0;
    const limit = Number(cat.budget) || 0;
    const remaining = Math.max(0, limit - spent);
    const percentage = limit > 0 ? Math.round((spent / limit) * 100) : 0;
    const theme = getBudgetCategoryTheme(cat.name);

    return {
      ...cat,
      spent,
      budget: limit,
      remaining,
      percentage,
      iconKey: cat.iconKey || theme.iconKey,
      iconBg: cat.iconBg || theme.iconBg,
      iconColor: cat.iconColor || theme.iconColor,
    };
  });

  const totalSpent = categories.reduce((sum, c) => sum + c.spent, 0);
  const totalBudget = Number(budget.totalBudget) || categories.reduce((sum, c) => sum + c.budget, 0);
  const remainingBudget = Math.max(0, totalBudget - totalSpent);
  const percentageUsed = totalBudget > 0 ? ((totalSpent / totalBudget) * 100).toFixed(1) : '0.0';

  return {
    ...budget,
    totalBudget,
    totalSpent,
    remainingBudget,
    percentageUsed,
    categories,
  };
};

/**
 * Fetches budget data for a specific month.
 * If data is not configured for the month, returns null (to show empty state).
 * 
 * @param {string} month 
 * @returns {Promise<object|null>}
 */
export const getBudgetForMonth = async (month = 'October 2026') => {
  const raw = inMemoryBudgets[month] || null;
  return Promise.resolve(raw ? normalizeBudgetData(raw) : null);
};

/**
 * Sets or updates the monthly budget limit for a specific month.
 * 
 * @param {string} month 
 * @param {number} totalBudget 
 * @returns {Promise<object>}
 */
export const setMonthlyBudget = async (month, totalBudget) => {
  const numericBudget = Math.max(0, Number(totalBudget) || 0);

  if (!inMemoryBudgets[month]) {
    inMemoryBudgets[month] = {
      month,
      totalBudget: numericBudget,
      categories: [],
    };
  } else {
    inMemoryBudgets[month].totalBudget = numericBudget;
  }

  return Promise.resolve(normalizeBudgetData(inMemoryBudgets[month]));
};

/**
 * Adds a new category budget limit to a month.
 * 
 * @param {string} month 
 * @param {{ name: string, budget: number, spent?: number }} categoryData 
 * @returns {Promise<object>}
 */
export const addCategoryBudget = async (month, categoryData) => {
  if (!inMemoryBudgets[month]) {
    inMemoryBudgets[month] = {
      month,
      totalBudget: Number(categoryData.budget) || 0,
      categories: [],
    };
  }

  const theme = getBudgetCategoryTheme(categoryData.name);
  const newCat = {
    id: `bcat-${Date.now()}`,
    name: categoryData.name.trim(),
    spent: Number(categoryData.spent) || 0,
    budget: Number(categoryData.budget) || 0,
    iconKey: theme.iconKey,
    iconBg: theme.iconBg,
    iconColor: theme.iconColor,
  };

  inMemoryBudgets[month].categories.push(newCat);
  return Promise.resolve(normalizeBudgetData(inMemoryBudgets[month]));
};

/**
 * Updates an existing category budget limit.
 * 
 * @param {string} month 
 * @param {string} categoryId 
 * @param {number} newBudgetLimit 
 * @returns {Promise<object>}
 */
export const updateCategoryBudget = async (month, categoryId, newBudgetLimit) => {
  if (!inMemoryBudgets[month]) return Promise.resolve(null);

  const catIndex = inMemoryBudgets[month].categories.findIndex((c) => c.id === categoryId);
  if (catIndex !== -1) {
    inMemoryBudgets[month].categories[catIndex].budget = Number(newBudgetLimit) || 0;
  }

  return Promise.resolve(normalizeBudgetData(inMemoryBudgets[month]));
};

export default {
  getBudgetForMonth,
  setMonthlyBudget,
  addCategoryBudget,
  updateCategoryBudget,
  normalizeBudgetData,
  getBudgetCategoryTheme,
};
