import { openDB } from 'idb';

const DB_NAME = 'LoLGPT_DB';
const DB_VERSION = 1;

// Initialize IndexedDB
export const initDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('chats')) {
        db.createObjectStore('chats', { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains('images')) {
        db.createObjectStore('images', { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains('pdfs')) {
        db.createObjectStore('pdfs', { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains('voices')) {
        db.createObjectStore('voices', { keyPath: 'id', autoIncrement: true });
      }
    },
  });
};

// Generic CRUD operations
export const saveToStore = async (storeName, data) => {
  const db = await initDB();
  const tx = db.transaction(storeName, 'readwrite');
  const id = await tx.store.add({ ...data, timestamp: Date.now() });
  await tx.done;
  return id;
};

export const getAllFromStore = async (storeName) => {
  const db = await initDB();
  return db.getAll(storeName);
};

export const getFromStore = async (storeName, id) => {
  const db = await initDB();
  return db.get(storeName, id);
};

export const updateInStore = async (storeName, id, data) => {
  const db = await initDB();
  const tx = db.transaction(storeName, 'readwrite');
  await tx.store.put({ ...data, id, timestamp: Date.now() });
  await tx.done;
};

export const deleteFromStore = async (storeName, id) => {
  const db = await initDB();
  const tx = db.transaction(storeName, 'readwrite');
  await tx.store.delete(id);
  await tx.done;
};

export const clearStore = async (storeName) => {
  const db = await initDB();
  const tx = db.transaction(storeName, 'readwrite');
  await tx.store.clear();
  await tx.done;
};

// LocalStorage helpers
export const saveToLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

export const getFromLocalStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue;
  }
};

export const removeFromLocalStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing from localStorage:', error);
    return false;
  }
};
