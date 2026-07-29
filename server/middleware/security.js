const AuditLog = require('../models/AuditLog');
const User = require('../models/User');

class SecurityMonitor {
  static getClientIp(req) {
    if (!req) return '-';
    return (
      req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      req.socket?.remoteAddress ||
      req.ip ||
      '-'
    );
  }

  static async logEvent({ userId, userEmail, action, req, ip, userAgent, details, status = 'SUCCESS', severity = 'info' }) {
    try {
      const resolvedIp = ip || (req ? this.getClientIp(req) : '-');
      const resolvedUserAgent = userAgent || (req?.headers ? req.headers['user-agent'] : '');
      const logId = `L-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const log = new AuditLog({
        id: logId,
        userId: userId || req?.user?.id || "",
        userEmail: userEmail || req?.user?.email || "",
        action,
        ip: resolvedIp,
        userAgent: resolvedUserAgent,
        details: typeof details === 'object' ? JSON.stringify(details) : details,
        status,
        severity,
        time: new Date().toLocaleString(),
        entity: userId ? `User · ${userId}` : "Auth"
      });
      await log.save();
    } catch (err) {
      console.error('Failed to log audit event:', err);
    }
  }

  static async checkSuspiciousActivity(userId) {
    if (!userId) return { suspended: false };
    const failedLogins = await AuditLog.countDocuments({
      userId,
      action: 'LOGIN',
      status: 'FAILED',
      timestamp: { $gte: new Date(Date.now() - 15 * 60 * 1000) }
    });

    if (failedLogins >= 5) {
      await User.findOneAndUpdate({ id: userId }, { status: 'Suspended' });
      return { suspended: true, reason: 'Multiple failed login attempts' };
    }

    return { suspended: false };
  }
}

module.exports = SecurityMonitor;
