// Colon Classification (CC 6th Edition)
// L3 Engine Cache & Expert Review Queue Module
// Items here are labelled 'engine' and are NEVER treated as proof.
// 'NEEDS REVIEW' items are routed to the expert queue for manual validation and promotion to L2 Gold.

const STORAGE_KEY_EXPERT_QUEUE = 'cc_expert_review_queue_v1';
const STORAGE_KEY_ENGINE_LOGS = 'cc_engine_generated_log_v1';

const hasStorage = typeof localStorage !== 'undefined';
let memoryQueue = [];

export class ExpertReviewManager {
  static getQueue() {
    try {
      if (hasStorage) {
        const data = localStorage.getItem(STORAGE_KEY_EXPERT_QUEUE);
        return data ? JSON.parse(data) : [];
      }
      return memoryQueue;
    } catch {
      return [];
    }
  }

  static addToQueue(item) {
    try {
      const queue = this.getQueue();
      // Avoid duplicate titles
      const filtered = queue.filter(
        (q) => q.rawTitle.toLowerCase().trim() !== item.rawTitle.toLowerCase().trim()
      );
      const queueItem = {
        id: `REV_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        rawTitle: item.rawTitle,
        attemptedNumber: item.classNumber || 'Unassigned',
        status: 'NEEDS REVIEW',
        reason: item.statusReason || 'Pending expert verification',
        unresolvedWords: item.unresolvedWords || [],
        facetsFound: item.facetTable || [],
        timestamp: Date.now(),
        reviewerStatus: 'PENDING'
      };
      const updated = [queueItem, ...filtered].slice(0, 100);

      if (hasStorage) {
        localStorage.setItem(STORAGE_KEY_EXPERT_QUEUE, JSON.stringify(updated));
      } else {
        memoryQueue = updated;
      }
      return queueItem;
    } catch (e) {
      console.warn('Could not save to expert queue:', e);
      return null;
    }
  }

  static approveToGold(queueId, approvedNumber, expertNotes = '') {
    try {
      const queue = this.getQueue();
      const target = queue.find((q) => q.id === queueId);
      if (!target) return false;

      target.reviewerStatus = 'APPROVED';
      target.finalApprovedNumber = approvedNumber || target.attemptedNumber;
      target.expertNotes = expertNotes;
      target.approvedAt = Date.now();

      if (hasStorage) {
        localStorage.setItem(STORAGE_KEY_EXPERT_QUEUE, JSON.stringify(queue));
      } else {
        memoryQueue = queue;
      }
      return target;
    } catch {
      return false;
    }
  }

  static rejectItem(queueId, reason = '') {
    try {
      const queue = this.getQueue();
      const target = queue.find((q) => q.id === queueId);
      if (!target) return false;

      target.reviewerStatus = 'REJECTED';
      target.rejectionReason = reason;
      target.rejectedAt = Date.now();

      if (hasStorage) {
        localStorage.setItem(STORAGE_KEY_EXPERT_QUEUE, JSON.stringify(queue));
      } else {
        memoryQueue = queue;
      }
      return true;
    } catch {
      return false;
    }
  }

  static clearQueue() {
    try {
      if (hasStorage) {
        localStorage.removeItem(STORAGE_KEY_EXPERT_QUEUE);
      } else {
        memoryQueue = [];
      }
      return true;
    } catch {
      return false;
    }
  }
}
