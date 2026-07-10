/**
 * Restricts route access to specific roles
 * Usage: router.get('/admin-only', protect, authorize('admin'), controllerFn)
 * @param  {...String} roles - allowed roles, e.g. authorize('admin', 'vendor')
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, please login first',
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Role '${req.user.role}' is not permitted to perform this action`,
      });
    }

    next();
  };
};

module.exports = { authorize };