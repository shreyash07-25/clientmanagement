const db = require('../db');

exports.stats = (req, res) => {
  const leads = db.all('leads');
  const opps = db.all('opportunities');
  const active = opps.filter((o) => !['Won', 'Lost'].includes(o.stage));

  const months = {};
  for (const o of opps) {
    if (!o.closeDate || o.stage === 'Lost') continue;
    const key = o.closeDate.slice(0, 7);
    months[key] = months[key] || { won: 0, pipeline: 0 };
    months[key][o.stage === 'Won' ? 'won' : 'pipeline'] += o.value;
  }
  const salesByMonth = Object.keys(months).sort().map((key) => ({
    month: new Date(`${key}-01`).toLocaleString('en-US', { month: 'short', year: '2-digit', timeZone: 'UTC' }),
    ...months[key],
  }));

  const leadsByStatus = ['New', 'Contacted', 'Qualified', 'Lost'].map((status) => ({
    status,
    count: leads.filter((l) => l.status === status).length,
  }));

  const recentActivities = db.all('activities')
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .slice(0, 5);

  res.json({
    totalLeads: leads.length,
    totalContacts: db.all('contacts').length,
    activeOpportunities: active.length,
    expectedRevenue: active.reduce((sum, o) => sum + o.value, 0),
    salesByMonth,
    leadsByStatus,
    recentActivities,
  });
};
