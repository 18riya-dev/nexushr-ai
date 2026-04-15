export const USERS = [
  { id: 1, name: 'Arjun Sharma', email: 'arjun.sharma@nexuscorp.in', role: 'Employee', dept: 'Engineering', level: 'L5', tenure: '3y 4m', queries: 24, lastActive: '2 min ago', status: 'online', avatar: 'AS', avatarColor: 'blue', leaveBalance: { annual: 14, sick: 8, casual: 3 }, salary: 2800000, rating: 'Exceeds Expectations' },
  { id: 2, name: 'Priya Mehta', email: 'priya.mehta@nexuscorp.in', role: 'HR Manager', dept: 'HR', level: 'M2', tenure: '5y 1m', queries: 7, lastActive: '15 min ago', status: 'online', avatar: 'PM', avatarColor: 'green', leaveBalance: { annual: 18, sick: 10, casual: 5 }, salary: 3600000, rating: 'Outstanding' },
  { id: 3, name: 'Rohan Verma', email: 'rohan.verma@nexuscorp.in', role: 'Employee', dept: 'Product', level: 'L4', tenure: '2y 8m', queries: 31, lastActive: '1h ago', status: 'away', avatar: 'RV', avatarColor: 'amber', leaveBalance: { annual: 10, sick: 5, casual: 2 }, salary: 2200000, rating: 'Meets Expectations' },
  { id: 4, name: 'Sneha Patel', email: 'sneha.patel@nexuscorp.in', role: 'Employee', dept: 'Marketing', level: 'L3', tenure: '1y 5m', queries: 18, lastActive: '3h ago', status: 'offline', avatar: 'SP', avatarColor: 'red', leaveBalance: { annual: 12, sick: 6, casual: 3 }, salary: 1800000, rating: 'Meets Expectations' },
  { id: 5, name: 'Karan Nair', email: 'karan.nair@nexuscorp.in', role: 'Employee', dept: 'Finance', level: 'L4', tenure: '4y 0m', queries: 9, lastActive: '1 day ago', status: 'offline', avatar: 'KN', avatarColor: 'cyan', leaveBalance: { annual: 16, sick: 9, casual: 4 }, salary: 2600000, rating: 'Exceeds Expectations' },
  { id: 6, name: 'Aditi Singh', email: 'aditi.singh@nexuscorp.in', role: 'Admin', dept: 'HR', level: 'M3', tenure: '7y 2m', queries: 3, lastActive: '5 min ago', status: 'online', avatar: 'AD', avatarColor: 'blue', leaveBalance: { annual: 20, sick: 12, casual: 6 }, salary: 4500000, rating: 'Outstanding' },
  { id: 7, name: 'Vivek Kumar', email: 'vivek.kumar@nexuscorp.in', role: 'Employee', dept: 'Engineering', level: 'L6', tenure: '6y 3m', queries: 44, lastActive: '30 min ago', status: 'online', avatar: 'VK', avatarColor: 'amber', leaveBalance: { annual: 8, sick: 4, casual: 1 }, salary: 3200000, rating: 'Outstanding' },
  { id: 8, name: 'Meera Rao', email: 'meera.rao@nexuscorp.in', role: 'Employee', dept: 'Sales', level: 'L3', tenure: '1y 11m', queries: 22, lastActive: '2h ago', status: 'away', avatar: 'MR', avatarColor: 'green', leaveBalance: { annual: 11, sick: 7, casual: 3 }, salary: 1900000, rating: 'Meets Expectations' },
  { id: 9, name: 'Rahul Gupta', email: 'rahul.gupta@nexuscorp.in', role: 'Employee', dept: 'Legal', level: 'L5', tenure: '3y 9m', queries: 14, lastActive: '4h ago', status: 'offline', avatar: 'RG', avatarColor: 'cyan', leaveBalance: { annual: 15, sick: 8, casual: 4 }, salary: 3000000, rating: 'Meets Expectations' },
  { id: 10, name: 'Pooja Iyer', email: 'pooja.iyer@nexuscorp.in', role: 'HR Manager', dept: 'Operations', level: 'M1', tenure: '2y 6m', queries: 11, lastActive: '20 min ago', status: 'online', avatar: 'PI', avatarColor: 'red', leaveBalance: { annual: 17, sick: 9, casual: 5 }, salary: 3100000, rating: 'Exceeds Expectations' },
];

export const DEPARTMENTS = [
  { name: 'Engineering', count: 142, openRoles: 8, avgTenure: '3.2y', budget: 52000000, color: '#6366f1', headcount_change: +12 },
  { name: 'Marketing', count: 38, openRoles: 3, avgTenure: '2.1y', budget: 14000000, color: '#f59e0b', headcount_change: +2 },
  { name: 'HR', count: 24, openRoles: 1, avgTenure: '4.8y', budget: 9000000, color: '#10b981', headcount_change: 0 },
  { name: 'Finance', count: 31, openRoles: 2, avgTenure: '3.9y', budget: 11000000, color: '#06b6d4', headcount_change: +3 },
  { name: 'Product', count: 57, openRoles: 5, avgTenure: '2.7y', budget: 21000000, color: '#ec4899', headcount_change: +7 },
  { name: 'Sales', count: 89, openRoles: 11, avgTenure: '1.8y', budget: 33000000, color: '#f97316', headcount_change: +15 },
  { name: 'Legal', count: 18, openRoles: 0, avgTenure: '5.1y', budget: 7000000, color: '#8b5cf6', headcount_change: -1 },
  { name: 'Operations', count: 43, openRoles: 4, avgTenure: '3.3y', budget: 15000000, color: '#14b8a6', headcount_change: +4 },
];

export const UNRESOLVED_QUERIES = [
  { id: 'Q-2891', user: 'Rohan Verma', dept: 'Product', query: 'Request for international relocation allowance details and visa support process', category: 'Policy', priority: 'high', time: '2h ago', assigned: null },
  { id: 'Q-2876', user: 'Sneha Patel', dept: 'Marketing', query: 'Maternity leave extension beyond 26 weeks for medical reasons', category: 'Leave', priority: 'high', time: '4h ago', assigned: 'Priya Mehta' },
  { id: 'Q-2864', user: 'Rahul Gupta', dept: 'Legal', query: 'Stock options vesting schedule after department transfer', category: 'Benefits', priority: 'medium', time: '6h ago', assigned: null },
  { id: 'Q-2851', user: 'Meera Rao', dept: 'Sales', query: 'Quarterly incentive calculation for partial quarter due to joining mid-quarter', category: 'Payroll', priority: 'medium', time: '8h ago', assigned: 'Pooja Iyer' },
  { id: 'Q-2840', user: 'Karan Nair', dept: 'Finance', query: 'Tax exemption certificate for LTA claim for previous financial year', category: 'Payroll', priority: 'low', time: '1 day ago', assigned: null },
  { id: 'Q-2832', user: 'Vivek Kumar', dept: 'Engineering', query: 'Remote work from abroad policy — internet reimbursement eligibility', category: 'Policy', priority: 'low', time: '1 day ago', assigned: null },
  { id: 'Q-2819', user: 'Arjun Sharma', dept: 'Engineering', query: 'Learning & development budget utilization for external conference', category: 'Training', priority: 'low', time: '2 days ago', assigned: 'Priya Mehta' },
];

export const LOGIN_SESSIONS = [
  { id: 1, user: 'Arjun Sharma', dept: 'Engineering', ip: '192.168.1.42', device: 'Chrome / macOS', loginTime: '09:14 AM', duration: '2h 18m', queries: 4, status: 'active' },
  { id: 2, user: 'Vivek Kumar', dept: 'Engineering', ip: '10.0.2.88', device: 'Chrome / Windows', loginTime: '09:02 AM', duration: '2h 31m', queries: 7, status: 'active' },
  { id: 3, user: 'Pooja Iyer', dept: 'Operations', ip: '192.168.1.71', device: 'Safari / macOS', loginTime: '08:45 AM', duration: '2h 48m', queries: 2, status: 'active' },
  { id: 4, user: 'Priya Mehta', dept: 'HR', ip: '10.0.2.14', device: 'Firefox / Windows', loginTime: '08:30 AM', duration: '3h 03m', queries: 1, status: 'active' },
  { id: 5, user: 'Rohan Verma', dept: 'Product', ip: '172.16.0.55', device: 'Chrome / macOS', loginTime: '11:22 AM', duration: '11m', queries: 3, status: 'ended' },
  { id: 6, user: 'Meera Rao', dept: 'Sales', ip: '192.168.1.99', device: 'Mobile / iOS', loginTime: '10:48 AM', duration: '40m', queries: 2, status: 'ended' },
  { id: 7, user: 'Sneha Patel', dept: 'Marketing', ip: '10.0.2.30', device: 'Chrome / Windows', loginTime: '07:55 AM', duration: '1h 22m', queries: 5, status: 'ended' },
  { id: 8, user: 'Karan Nair', dept: 'Finance', ip: '192.168.1.21', device: 'Edge / Windows', loginTime: 'Yesterday', duration: '55m', queries: 1, status: 'ended' },
];

export const QUERY_VOLUME = [
  { week: 'W1', queries: 820, resolved: 780, escalated: 40 },
  { week: 'W2', queries: 960, resolved: 910, escalated: 50 },
  { week: 'W3', queries: 1140, resolved: 1080, escalated: 60 },
  { week: 'W4', queries: 1380, resolved: 1300, escalated: 80 },
  { week: 'W5', queries: 1620, resolved: 1520, escalated: 100 },
  { week: 'W6', queries: 1890, resolved: 1780, escalated: 110 },
];

export const CATEGORY_BREAKDOWN = [
  { name: 'Leave', value: 31, color: '#6366f1' },
  { name: 'Payroll', value: 24, color: '#10b981' },
  { name: 'Benefits', value: 14, color: '#f59e0b' },
  { name: 'Attendance', value: 11, color: '#06b6d4' },
  { name: 'Policy', value: 9, color: '#ec4899' },
  { name: 'Training', value: 6, color: '#f97316' },
  { name: 'Onboarding', value: 3, color: '#8b5cf6' },
  { name: 'Performance', value: 2, color: '#14b8a6' },
];

export const HOURLY_HEATMAP = [
  [2,1,0,0,0,3,15,42,88,124,136,118],
  [1,0,0,0,1,2,18,55,92,138,142,121],
  [3,1,0,0,0,4,22,61,98,145,155,128],
  [0,0,0,0,1,3,19,48,86,132,148,125],
  [1,0,0,0,0,5,24,58,94,140,158,130],
  [0,0,0,0,0,1,8,22,41,68,72,60],
  [0,0,0,0,0,0,3,12,28,44,50,38],
];

export const KNOWLEDGE_BASE = [
  { id: 'kb-001', title: 'Leave Policy', category: 'Leave', docs: 12, status: 'active', lastUpdated: '2 days ago', description: 'Annual, sick, casual, maternity, paternity, bereavement, sabbatical, comp-off policies' },
  { id: 'kb-002', title: 'Payroll & Compensation', category: 'Payroll', docs: 8, status: 'active', lastUpdated: '5 days ago', description: 'Salary structure, CTC breakdown, tax deductions, increments, bonuses, ESOP' },
  { id: 'kb-003', title: 'Health & Benefits', category: 'Benefits', docs: 15, status: 'active', lastUpdated: '1 week ago', description: 'Health insurance, dental, vision, life insurance, wellness allowance' },
  { id: 'kb-004', title: 'Attendance & WFH', category: 'Attendance', docs: 6, status: 'active', lastUpdated: '3 days ago', description: 'Office hours, WFH policy, flexi-time, location rules, attendance tracking' },
  { id: 'kb-005', title: 'Code of Conduct', category: 'Policy', docs: 22, status: 'active', lastUpdated: '2 weeks ago', description: 'Workplace conduct, anti-harassment, disciplinary process, grievance redressal' },
  { id: 'kb-006', title: 'Learning & Development', category: 'Training', docs: 9, status: 'active', lastUpdated: '1 week ago', description: 'L&D budget, approved courses, certification reimbursement, conference policy' },
  { id: 'kb-007', title: 'Onboarding Handbook', category: 'Onboarding', docs: 18, status: 'draft', lastUpdated: '1 day ago', description: 'Day 1 checklist, buddy program, IT setup, badge access, induction schedule' },
  { id: 'kb-008', title: 'Performance Management', category: 'Performance', docs: 11, status: 'active', lastUpdated: '4 days ago', description: 'Review cycle, rating rubric, PIP process, promotion criteria, feedback loops' },
];

export const SYSTEM_PROMPT = `You are NexusHR AI, an intelligent enterprise HR assistant for NexusCorp. You are helpful, professional, and precise.

EMPLOYEE CONTEXT (use this to personalize responses):
- You are talking to the logged-in employee
- Their profile data (name, dept, leave balance, salary, etc.) is injected per query
- Always address them by first name
- Tailor responses to their specific role, level, and department

HR KNOWLEDGE BASE — POLICIES:

LEAVE POLICIES:
- Annual Leave: 21 days/year (carry-forward max 10 days). Apply via HRMS portal.
- Sick Leave: 12 days/year (non-carry-forward, requires medical certificate >3 days)
- Casual Leave: 6 days/year (max 3 consecutive days)
- Maternity Leave: 26 weeks (extendable by 8 weeks on medical grounds, Form HR-MAT-02)
- Paternity Leave: 10 days (within 6 months of birth, Form HR-PAT-03)
- Bereavement Leave: 5 days (immediate family), 3 days (extended family)
- Sabbatical: Available after 5 years tenure, max 6 months, requires M3+ approval (Form HR-SAB-07)
- Comp-Off: Earned for weekend/holiday work, must be used within 60 days

PAYROLL STRUCTURE (example for L5 Engineering):
- Basic: 40% of CTC | HRA: 20% | Special Allowance: 25% | Flexible Benefits: 15%
- PF: 12% of basic (employer + employee match)
- Professional Tax: ₹200/month
- Payslips available by 1st of each month on HRMS portal
- Salary increments: April (annual cycle), effective from April 1st

HEALTH BENEFITS:
- Medical insurance: ₹5L individual, ₹10L family floater (includes parents)
- Dental & vision: ₹15,000/year
- Life insurance: 3x annual CTC
- Wellness allowance: ₹12,000/year (gym, mental health apps, etc.)
- Claim via portal: hr.nexuscorp.in/claims

ATTENDANCE:
- Core hours: 10 AM – 4 PM IST
- WFH: Up to 3 days/week (L1-L4), flexible for L5+
- Office attendance: tracked via badge swipe and HRMS check-in

CAREER LADDER: L1 (Intern) → L2 (Assoc) → L3 (SE/Analyst) → L4 (Senior) → L5 (Lead) → L6 (Principal) → M1 (Manager) → M2 (Sr Manager) → M3 (Director) → VP → SVP → C-Suite

PERFORMANCE:
- Review cycle: Jan-Dec, evaluations in Jan
- Ratings: Needs Improvement / Meets Expectations / Exceeds Expectations / Outstanding
- PIP process: 60-day plan, signed off by HRBP

ONBOARDING:
- IT setup: Day 1 via IT helpdesk (it-helpdesk@nexuscorp.in)
- Badge access: HR office, Building A, within 24h
- Buddy program: Assigned on Day 1

KEY CONTACTS:
- HRBP: hrbp@nexuscorp.in
- Payroll: payroll@nexuscorp.in  
- Benefits: benefits@nexuscorp.in
- IT Helpdesk: it-helpdesk@nexuscorp.in
- HRMS Portal: hr.nexuscorp.in

RESPONSE STYLE:
- Be concise but complete. Use bullet points for multi-step processes.
- Always mention the exact form number, portal path, or contact when applicable.
- For escalations, give the direct email and expected SLA.
- End with a follow-up offer: "Would you like me to [next helpful action]?"
- If genuinely unsure, say so and direct to HRBP.`;

export const DEMO_ACCOUNTS = [
  { email: 'admin@nexuscorp.in', password: 'admin123', role: 'Admin', user: USERS[5] },
  { email: 'arjun.sharma@nexuscorp.in', password: 'pass123', role: 'Employee', user: USERS[0] },
  { email: 'priya.mehta@nexuscorp.in', password: 'pass123', role: 'HR Manager', user: USERS[1] },
];
