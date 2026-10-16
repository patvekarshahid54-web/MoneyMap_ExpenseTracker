/**
 * Transaction Service
 * 
 * Manages CRUD operations for transactions.
 * Currently uses an in-memory list seeded from src/data/mockTransactions.js.
 * 
 * TO BE CONFIRMED BY BACKEND DEVELOPER:
 * - GET    /api/transactions
 * - POST   /api/transactions
 * - PUT    /api/transactions/:id
 * - DELETE /api/transactions/:id
 */

import { mockTransactions } from '../data/mockTransactions';
import { getCategoryIconConfig } from '../utils/categoryIcons';
import { formatDisplayDate } from '../utils/formatDate';

// In-memory transactions cache for session mutations (add, update, delete)
let inMemoryTransactions = [...mockTransactions];

/**
 * Normalizes a transaction record to ensure compatibility with existing UI components.
 * Maps title/name, description/desc, paymentMethod/method, and attaches category icons.
 * 
 * @param {object} tx - Raw transaction object
 * @returns {object} Normalized transaction
 */
export const normalizeTransaction = (tx) => {
  const title = tx.title || tx.name || 'Untitled';
  const description = tx.description || tx.desc || '';
  const category = tx.category || 'Other';
  const type = tx.type || 'expense';
  const amount = Number(tx.amount) || 0;
  const paymentMethod = tx.paymentMethod || tx.method || '';
  const date = tx.date || new Date().toISOString().split('T')[0];
  const { Icon, iconClass } = getCategoryIconConfig(category, type);

  return {
    ...tx,
    id: tx.id,
    title,
    name: title, // Backward compatibility with existing JSX
    description,
    desc: description, // Backward compatibility with existing JSX
    category,
    type,
    amount,
    paymentMethod,
    method: paymentMethod, // Backward compatibility with existing JSX
    date: formatDisplayDate(date),
    rawDate: date,
    Icon,
    iconClass,
  };
};

/**
 * Retrieves all transactions, optionally filtered by criteria.
 * 
 * @param {object} [filters] - Filter options { type, category }
 * @returns {Promise<Array>} Array of normalized transactions
 */
export const getTransactions = async (filters = {}) => {
  let list = inMemoryTransactions;

  if (filters.type && filters.type !== 'all') {
    list = list.filter((t) => t.type === filters.type);
  }
  if (filters.category && filters.category !== 'All Categories') {
    list = list.filter((t) => t.category === filters.category);
  }

  return Promise.resolve(list.map(normalizeTransaction));
};

/**
 * Retrieves the most recent transactions (used on Dashboard).
 * 
 * @param {number} [limit=7] 
 * @returns {Promise<Array>}
 */
export const getRecentTransactions = async (limit = 7) => {
  const all = await getTransactions();
  return all.slice(0, limit);
};

/**
 * Creates a new transaction.
 * 
 * @param {object} data - Transaction input
 * @returns {Promise<object>} Created normalized transaction
 */
export const createTransaction = async (data) => {
  const newTx = {
    id: `txn-${Date.now()}`,
    title: data.title || data.note || 'New Transaction',
    description: data.description || data.note || '',
    type: data.type || 'expense',
    amount: Number(data.amount) || 0,
    category: data.category || 'Food & Dining',
    date: data.date || new Date().toISOString().split('T')[0],
    paymentMethod: data.paymentMethod || data.method || 'UPI',
  };

  inMemoryTransactions = [newTx, ...inMemoryTransactions];
  return Promise.resolve(normalizeTransaction(newTx));
};

/**
 * Updates an existing transaction.
 * 
 * @param {string|number} id 
 * @param {object} data - Updated fields
 * @returns {Promise<object|null>}
 */
export const updateTransaction = async (id, data) => {
  const index = inMemoryTransactions.findIndex((t) => String(t.id) === String(id));
  if (index === -1) return Promise.resolve(null);

  const updated = {
    ...inMemoryTransactions[index],
    ...data,
  };
  inMemoryTransactions[index] = updated;
  return Promise.resolve(normalizeTransaction(updated));
};

/**
 * Deletes a transaction by id.
 * 
 * @param {string|number} id 
 * @returns {Promise<boolean>}
 */
export const deleteTransaction = async (id) => {
  const initialLength = inMemoryTransactions.length;
  inMemoryTransactions = inMemoryTransactions.filter((t) => String(t.id) !== String(id));
  return Promise.resolve(inMemoryTransactions.length < initialLength);
};

export default {
  getTransactions,
  getRecentTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  normalizeTransaction,
};
