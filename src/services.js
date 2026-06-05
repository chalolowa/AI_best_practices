import { v4 as uuidv4 } from 'uuid';
import logger from './logger.js';

export function generateId() {
  try {
    return uuidv4();
  } catch {
    return String(Date.now());
  }
}

export function calculateCost(tokensUsed) {
  if (!tokensUsed) return 0;
  return (tokensUsed || 0) * 0.0001;
}

export async function sendToAgent(ticket, classification) {
  logger.info('sendToAgent', { ticketId: ticket.userId, classification });
}

export async function sendToReviewQueue(ticket, classification) {
  logger.info('sendToReviewQueue', { ticketId: ticket.userId, classification });
}

export async function classifyTicket(ticket) {
  // Minimal stub: prefer calling existing queue/callLLM if available
  if (typeof global.callLLM === 'function') {
    return await global.callLLM(ticket);
  }
  return {
    category: 'other',
    confidence: 0,
    priority: 3,
    reasoning: 'stub-classification'
  };
}

export default { generateId, calculateCost, sendToAgent, sendToReviewQueue, classifyTicket };
