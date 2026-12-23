
const addCurrentDate = (req, res, next) => {
  req.currentDate = new Date().toLocaleString();
  next();
};

const logGetRequestDate = (req, res, next) => {
  if (req.method === 'GET') {
    console.log(`[GET Request] Current Date: ${req.currentDate}`);
  }
  next();
};

module.exports = {
  addCurrentDate,
  logGetRequestDate
};