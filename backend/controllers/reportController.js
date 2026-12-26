const getReports = async (req, res) => {
  try {
    const { range } = req.query; // daily, weekly, monthly, yearly
    
    const summary = {
      period: range || 'monthly',
      totalTokensIssued: 1450,
      tokensServed: 1380,
      tokensCancelled: 70,
      averageServiceMins: 8.2,
      peakHour: '10:00 AM - 11:30 AM',
      topOrganization: 'City General Hospital',
      satisfactionRating: '96.4%'
    };

    const breakdown = [
      { date: '2026-07-25', tokens: 180, served: 172, waitTime: 9.1 },
      { date: '2026-07-26', tokens: 210, served: 202, waitTime: 8.4 },
      { date: '2026-07-27', tokens: 195, served: 189, waitTime: 7.9 },
      { date: '2026-07-28', tokens: 240, served: 228, waitTime: 10.2 },
      { date: '2026-07-29', tokens: 260, served: 245, waitTime: 9.6 },
      { date: '2026-07-30', tokens: 225, served: 215, waitTime: 8.0 }
    ];

    return res.json({ success: true, summary, breakdown });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getReports
};
