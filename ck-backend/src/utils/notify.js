import Notification from '../models/Notification.js'
export const notify = (user, text) => user ? Notification.create({ user, text }).catch(() => {}) : null
