import { Doc, Text } from 'yjs';
import { IndexeddbPersistence } from 'y-indexeddb';

class SyncService {
  private docs: Map<string, Doc> = new Map();
  private persistences: Map<string, IndexeddbPersistence> = new Map();

  getDoc(projectId: string, chapterId: string): Doc {
    const key = `${projectId}-${chapterId}`;
    if (!this.docs.has(key)) {
      const doc = new Doc();
      this.docs.set(key, doc);
      
      // Persistence in IndexedDB for Offline-First
      try {
        const persistence = new IndexeddbPersistence(key, doc);
        this.persistences.set(key, persistence);
      } catch (e) {
        console.error('Failed to initialize Yjs persistence:', e);
      }
    }
    return this.docs.get(key)!;
  }

  getText(projectId: string, chapterId: string): Text {
    const doc = this.getDoc(projectId, chapterId);
    return doc.getText('content');
  }

  destroy(projectId: string, chapterId: string) {
    const key = `${projectId}-${chapterId}`;
    this.persistences.get(key)?.destroy();
    this.docs.get(key)?.destroy();
    this.persistences.delete(key);
    this.docs.delete(key);
  }
}

export const syncService = new SyncService();
