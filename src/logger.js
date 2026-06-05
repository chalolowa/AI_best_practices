import pino from 'pino';

const base = pino({ level: process.env.LOG_LEVEL || 'info' });

const logger = {
  info: (...args) => base.info(...args),
  warn: (...args) => base.warn(...args),
  error: (...args) => base.error(...args),
  log: async (obj) => {
    base.info(obj);
    return Promise.resolve();
  },
  logError: async (requestId, error) => {
    base.error({ requestId, err: error });
    return Promise.resolve();
  }
};

export default logger;
