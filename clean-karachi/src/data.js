export const STATUSES = ['Submitted','Under Review','Assigned','In Progress','Resolved','Citizen Verified','Reopened']
export const CATEGORIES = ['Garbage Management','Waterlogging & Drainage']
export const DEMO = [
  { id:'CK-DEMO-1042', category:CATEGORIES[0], title:'Overflowing bins near market', area:'Gulshan-e-Iqbal', date:'2026-11-28', status:'In Progress', note:'Team dispatched (demo update).' },
  { id:'CK-DEMO-1038', category:CATEGORIES[1], title:'Blocked drain on main road', area:'North Nazimabad', date:'2026-11-24', status:'Assigned', note:'Assigned to drainage unit (demo).' },
  { id:'CK-DEMO-1021', category:CATEGORIES[0], title:'Illegal dumping at vacant plot', area:'Korangi', date:'2026-11-15', status:'Resolved', note:'Cleared; awaiting citizen check (demo).' },
  { id:'CK-DEMO-1009', category:CATEGORIES[1], title:'Standing water outside school', area:'Saddar', date:'2026-11-09', status:'Under Review', note:'Reviewed by central team (demo).' },
]
export const ROLES = {
  citizen:{ name:'Citizen', desc:'Report problems and track your complaints.', icon:'User', email:'citizen@demo.pk',
    features:['Register and Login','Submit Garbage Reports','Submit Waterlogging Reports','Upload Complaint Photos','Track Complaint Status','Profile Management'],
    nav:[['overview','Dashboard','LayoutDashboard'],['report','Report an Issue','FilePlus'],['complaints','My Complaints','ListChecks'],['notifications','Notifications','Bell'],['profile','Profile','User']]},
  authority:{ name:'Authority', desc:'For government departments handling assigned complaints.', icon:'Landmark', email:'authority@demo.pk',
    features:['Authority Dashboard','View Assigned Complaints','View Uploaded Photos','Manage Response Teams','Update Complaint Status','Upload Action Evidence','Reports and Analytics'],
    nav:[['overview','Overview','LayoutDashboard'],['complaints','Assigned Complaints','ListChecks'],['teams','Response Teams','Users'],['areas','Area Information','MapPin'],['evidence','Action Evidence','Upload'],['analytics','Analytics','BarChart3'],['notifications','Notifications','Bell'],['profile','Profile','User']]},
  organization:{ name:'Organization', desc:'For NGOs, companies, universities and volunteer groups.', icon:'Building2', email:'org@demo.pk',
    features:['Organization Dashboard','Create Cleanup Campaigns','Manage Projects','Volunteer Management','Upload Project Evidence','Impact Reports'],
    nav:[['overview','Overview','LayoutDashboard'],['campaigns','Campaigns','Megaphone'],['projects','Projects','ClipboardList'],['volunteers','Volunteers','Users'],['evidence','Evidence','Upload'],['reports','Impact Reports','BarChart3'],['notifications','Notifications','Bell'],['profile','Profile','User']]},
  admin:{ name:'Super Admin', desc:'Central management area.', icon:'ShieldCheck', email:'admin@demo.pk', hidden:true,
    features:[],
    nav:[['overview','Platform Overview','LayoutDashboard'],['complaints','All Complaints','ListChecks'],['campaigns','Campaigns','Megaphone'],['analytics','Analytics','BarChart3'],['users','Roles & Permissions','Users'],['approvals','Account Approval','ShieldCheck'],['settings','Settings','Settings']]},
}
export const STATS = {
  citizen:[['Total Reports',12],['Pending',3],['In Progress',4],['Resolved',5]],
  authority:[['Assigned',48],['Pending',11],['In Progress',17],['Resolved',20]],
  organization:[['Active Campaigns',6],['Completed',14],['Volunteers',320],['Projects',9]],
  admin:[['Citizens',1280],['Authorities',14],['Organizations',37],['Complaints',642]],
}
export const PANELS = {
  notifications:[['Complaint CK-DEMO-1042 is In Progress','Demo notification'],['New update added to CK-DEMO-1021','Demo notification']],
  profile:[['Demo profile','Name, contact and area details are placeholders. No real account exists yet.']],
  areas:[['Gulshan-e-Iqbal','Garbage hotspots: 3 · Drain issues: 1 (sample)'],['North Nazimabad','Garbage hotspots: 1 · Drain issues: 4 (sample)'],['Korangi','Garbage hotspots: 5 · Drain issues: 2 (sample)'],['Saddar','Garbage hotspots: 2 · Drain issues: 3 (sample)']],
  teams:[['Drainage Unit A','6 members · Demo'],['Waste Collection Crew 3','9 members · Demo']],
  evidence:[['Upload action evidence','Photos of completed work will appear here once a backend is connected.']],
  analytics:[['Monthly trend','See chart on Overview (sample data).']],
  campaigns:[['Gulshan Weekend Cleanup','Volunteers 45 · Garbage Management · Demo'],['Drain Clearing Drive','Volunteers 28 · Waterlogging & Drainage · Demo']],
  projects:[['Neighbourhood Bin Audit','In planning · Demo'],['Monsoon Readiness Check','Active · Demo']],
  volunteers:[['University Green Club','60 volunteers · Demo'],['Youth Cleanup Network','42 volunteers · Demo']],
  reports:[['Q4 Impact Summary','Sample figures only · Demo']],
  users:[['Citizen','Submit and track complaints'],['Authority','Handle assigned complaints'],['Organization','Run campaigns'],['Super Admin','Review, assign and manage']],
  approvals:[['Karachi Water Dept. – pending','Approval required (demo)'],['Green Youth Society – pending','Approval required (demo)']],
  settings:[['Platform settings','Placeholders for backend phase.']],
}
export const TREND = [{m:'Jul',v:22},{m:'Aug',v:41},{m:'Sep',v:35},{m:'Oct',v:52},{m:'Nov',v:47},{m:'Dec',v:60}]
