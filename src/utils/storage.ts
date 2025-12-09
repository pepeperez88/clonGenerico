import { User } from '../types/game';

const STORAGE_KEYS = {
  USERS: 'gamification_users',
  CURRENT_USER: 'gamification_current_user'
};

export const storageUtils = {
  // Users
  getAllUsers(): User[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : [];
  },

  saveUser(user: User): void {
    if (typeof window === 'undefined') return;
    const users = this.getAllUsers();
    const existingIndex = users.findIndex(u => u.id === user.id);
    
    if (existingIndex >= 0) {
      users[existingIndex] = user;
    } else {
      users.push(user);
    }
    
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  // Current User
  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },

  setCurrentUser(user: User | null): void {
    if (typeof window === 'undefined') return;
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  updateCurrentUserScore(additionalScore: number, levelId: number): void {
    const user = this.getCurrentUser();
    if (!user) return;

    user.score += additionalScore;
    if (!user.completedLevels.includes(levelId)) {
      user.completedLevels.push(levelId);
    }

    this.setCurrentUser(user);
    this.saveUser(user);
  },

  clearAll(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEYS.USERS);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};

// Crear algunos usuarios de ejemplo para el ranking
export const initializeMockUsers = () => {
  const existingUsers = storageUtils.getAllUsers();
  
  if (existingUsers.length === 0) {
    const mockUsers: User[] = [
      {
        id: 'mock-1',
        documentId: '12345678',
        firstName: 'María',
        lastName: 'González',
        score: 1250,
        completedLevels: [1, 2, 3, 4, 5, 6, 7],
        qrCode: 'QR-MOCK-001',
        registeredAt: new Date(Date.now() - 86400000 * 2).toISOString()
      },
      {
        id: 'mock-2',
        documentId: '87654321',
        firstName: 'Carlos',
        lastName: 'Rodríguez',
        score: 1100,
        completedLevels: [1, 2, 3, 4, 5, 6],
        qrCode: 'QR-MOCK-002',
        registeredAt: new Date(Date.now() - 86400000 * 1).toISOString()
      },
      {
        id: 'mock-3',
        documentId: '11223344',
        firstName: 'Ana',
        lastName: 'Martínez',
        score: 850,
        completedLevels: [1, 2, 3, 4, 5],
        qrCode: 'QR-MOCK-003',
        registeredAt: new Date(Date.now() - 86400000 * 3).toISOString()
      },
      {
        id: 'mock-4',
        documentId: '55667788',
        firstName: 'Luis',
        lastName: 'Pérez',
        score: 650,
        completedLevels: [1, 2, 3, 4],
        qrCode: 'QR-MOCK-004',
        registeredAt: new Date(Date.now() - 86400000 * 1).toISOString()
      },
      {
        id: 'mock-5',
        documentId: '99887766',
        firstName: 'Laura',
        lastName: 'Torres',
        score: 450,
        completedLevels: [1, 2, 3],
        qrCode: 'QR-MOCK-005',
        registeredAt: new Date(Date.now() - 86400000 * 4).toISOString()
      }
    ];

    mockUsers.forEach(user => storageUtils.saveUser(user));
  }
};
