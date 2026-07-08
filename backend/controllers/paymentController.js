const crypto = require('crypto');

const processCardPayment = async (req, res) => {
  const txnId = 'TXN' + Date.now() + crypto.randomBytes(4).toString('hex').toUpperCase();
  res.json({ success: true, transactionId: txnId });
};

module.exports = { processCardPayment };
