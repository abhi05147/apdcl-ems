import type { ConsumerData } from '../../types';

const names = [
  'Rahim Ali', 'Priya Devi', 'Bhupen Das', 'Sanjay Bora', 'Rekha Kalita',
  'Abdul Hussain', 'Mina Sharma', 'Dipak Nath', 'Renu Gogoi', 'Kamal Baruah',
  'Fatema Begum', 'Anup Dutta', 'Sita Boro', 'Bijoy Thakur', 'Puja Hazarika',
  'Nazrul Islam', 'Mamoni Das', 'Tapan Sarma', 'Gita Chetia', 'Raju Moran',
  'Sabina Khatun', 'Hemanta Bora', 'Laxmi Devi', 'Nidul Rajbongshi', 'Bina Nath',
  'Ashraf Ali', 'Kamala Barua', 'Probin Das', 'Smita Pathak', 'Dinesh Doley',
];

const categories = ['LT-DOM', 'LT-COM', 'LT-IND', 'LT-AGR'];
const statuses: ConsumerData['status'][] = ['active', 'active', 'active', 'inactive', 'defaulter', 'active', 'active', 'disconnected'];

function makeConsumers(dtrId: string, count: number): ConsumerData[] {
  return Array.from({ length: count }, (_, i) => {
    const status = statuses[i % statuses.length];
    const pending = status === 'defaulter' ? Math.round(1000 + Math.random() * 9000) :
                    status === 'inactive' ? Math.round(200 + Math.random() * 800) : 0;
    const lastDate = new Date(2026, 4, Math.max(1, 25 - i * 2));
    return {
      id: `${dtrId}-con-${String(i + 1).padStart(3, '0')}`,
      dtrId,
      name: names[i % names.length],
      consumerNo: `CON${dtrId.replace('dtr-', '').replace(/-/g, '').toUpperCase()}${String(i + 1).padStart(3, '0')}`,
      category: categories[i % categories.length],
      loadKW: parseFloat((0.5 + Math.random() * 4.5).toFixed(1)),
      status,
      pendingBalance: pending,
      lastRecharged: lastDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      lastAmount: Math.round(200 + Math.random() * 1800),
    };
  });
}

export const consumersByDTR: Record<string, ConsumerData[]> = {
  'dtr-hji-001': makeConsumers('dtr-hji-001', 32),
  'dtr-hji-002': makeConsumers('dtr-hji-002', 28),
  'dtr-hji-003': makeConsumers('dtr-hji-003', 25),
  'dtr-hji-004': makeConsumers('dtr-hji-004', 30),
  'dtr-hji-005': makeConsumers('dtr-hji-005', 22),
  'dtr-hji-006': makeConsumers('dtr-hji-006', 18),
  'dtr-hji-007': makeConsumers('dtr-hji-007', 27),
  'dtr-hji-008': makeConsumers('dtr-hji-008', 24),
  'dtr-hji-009': makeConsumers('dtr-hji-009', 20),
  'dtr-hji-010': makeConsumers('dtr-hji-010', 15),
  'dtr-hji-011': makeConsumers('dtr-hji-011', 19),
  'dtr-hji-012': makeConsumers('dtr-hji-012', 23),
  'dtr-hji-013': makeConsumers('dtr-hji-013', 16),
  'dtr-hji-014': makeConsumers('dtr-hji-014', 12),
  'dtr-hji-015': makeConsumers('dtr-hji-015', 8),
};

export function getConsumerSummary(dtrId: string) {
  const list = consumersByDTR[dtrId] ?? [];
  return {
    total: list.length,
    active: list.filter(c => c.status === 'active').length,
    inactive: list.filter(c => c.status === 'inactive').length,
    disconnected: list.filter(c => c.status === 'disconnected').length,
    defaulters: list.filter(c => c.status === 'defaulter').length,
  };
}
