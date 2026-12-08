const { hash } = require('./hash');
const d = (m, day) => `2026-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
const lead = (i, name, email, phone, company, status, source) =>
  ({ id: `lead-${i}`, name, email, phone, company, status, source, createdAt: d(11, i) });
const contact = (i, name, email, phone, company) =>
  ({ id: `contact-${i}`, name, email, phone, company, createdAt: d(10, i) });
const opp = (i, name, company, value, stage, close) =>
  ({ id: `opp-${i}`, name, company, value, stage, closeDate: close, createdAt: d(9, i) });
const act = (i, title, description, dueDate, status) =>
  ({ id: `act-${i}`, title, description, dueDate, status, createdAt: d(12, i) });

module.exports = {
  users: [{ id: 'user-1', name: 'Demo Admin', email: 'admin@clientsphere.com', password: hash('admin123') }],
  leads: [
    lead(1, 'Aarav Mehta', 'aarav@northwind.io', '+91 98765 43210', 'Northwind', 'New', 'Website'),
    lead(2, 'Sara Lopez', 'sara@brightlabs.com', '+1 555 0101', 'BrightLabs', 'Contacted', 'LinkedIn'),
    lead(3, 'Daniel Kim', 'dkim@orbitworks.com', '+1 555 0102', 'OrbitWorks', 'Qualified', 'Referral'),
    lead(4, 'Priya Nair', 'priya@zenith.in', '+91 91234 56789', 'Zenith Retail', 'New', 'Event'),
    lead(5, 'Tom Becker', 'tom@kraftco.de', '+49 30 1234567', 'Kraft & Co', 'Lost', 'Cold Call'),
    lead(6, 'Mei Tanaka', 'mei@sakura.jp', '+81 3 5555 0103', 'Sakura Systems', 'Qualified', 'Website'),
    lead(7, 'Omar Haddad', 'omar@desertlogic.ae', '+971 4 555 0104', 'DesertLogic', 'Contacted', 'Referral'),
    lead(8, 'Emma Clarke', 'emma@harborpoint.co.uk', '+44 20 5550 105', 'Harbor Point', 'New', 'LinkedIn'),
  ],
  contacts: [
    contact(1, 'Rahul Verma', 'rahul@acme.com', '+91 99887 76655', 'Acme Corp'),
    contact(2, 'Linda Gray', 'linda@globex.com', '+1 555 0201', 'Globex'),
    contact(3, 'Carlos Ruiz', 'carlos@initech.com', '+1 555 0202', 'Initech'),
    contact(4, 'Ananya Rao', 'ananya@umbrella.in', '+91 90000 11122', 'Umbrella Ltd'),
    contact(5, 'John Smith', 'john@stark.com', '+1 555 0203', 'Stark Industries'),
    contact(6, 'Fatima Noor', 'fatima@wayne.com', '+1 555 0204', 'Wayne Enterprises'),
  ],
  opportunities: [
    opp(1, 'Website Redesign', 'Acme Corp', 18000, 'Won', d(8, 15)),
    opp(2, 'CRM Rollout', 'Globex', 42000, 'Won', d(10, 5)),
    opp(3, 'Annual Support Plan', 'Initech', 12000, 'Negotiation', d(12, 20)),
    opp(4, 'Analytics Suite', 'Umbrella Ltd', 36000, 'Proposal', d(1, 10).replace('2026', '2027')),
    opp(5, 'Mobile App Build', 'Stark Industries', 55000, 'Qualification', d(2, 15).replace('2026', '2027')),
    opp(6, 'Data Migration', 'Wayne Enterprises', 9000, 'Prospecting', d(12, 28)),
    opp(7, 'Training Package', 'Northwind', 6000, 'Lost', d(11, 2)),
  ],
  activities: [
    act(1, 'Call Aarav Mehta', 'Intro call about pricing', d(12, 10), 'Pending'),
    act(2, 'Send proposal to Umbrella', 'Include analytics add-on', d(12, 12), 'Pending'),
    act(3, 'Follow up with Globex', 'Check onboarding progress', d(12, 5), 'Completed'),
    act(4, 'Demo for Stark Industries', 'Mobile app walkthrough', d(12, 15), 'Pending'),
    act(5, 'Contract review', 'Initech support plan terms', d(12, 8), 'Completed'),
  ],
};
