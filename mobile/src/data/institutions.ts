export const INSTITUTIONS: string[] = [
  'Indian Institute of Technology Bombay',
  'Indian Institute of Technology Delhi',
  'Indian Institute of Technology Madras',
  'Birla Institute of Technology and Science, Pilani',
  'National Institute of Technology Trichy',
  'Vellore Institute of Technology',
  'MIT College of Engineering',
  'Pune Institute of Computer Technology',
  'Savitribai Phule Pune University',
  'University of Mumbai',
  'Delhi Technological University',
  'SRM Institute of Science and Technology',
  'Manipal Institute of Technology',
  'K J Somaiya College of Engineering',
];

export const DEPARTMENTS: { name: string; streams: string[] }[] = [
  { name: 'Computer Science', streams: ['AI & ML', 'Data Science', 'Cybersecurity', 'Software Engineering', 'Cloud Computing', 'Blockchain'] },
  { name: 'Information Technology', streams: ['Web Development', 'Mobile Development', 'Systems', 'Networking'] },
  { name: 'Electronics', streams: ['Embedded Systems', 'VLSI', 'IoT', 'Robotics'] },
  { name: 'Mechanical', streams: ['Design', 'Manufacturing', 'Thermal', 'Automobile'] },
  { name: 'Civil', streams: ['Structural', 'Transportation', 'Environmental'] },
  { name: 'Electrical', streams: ['Power Systems', 'Control Systems', 'Renewables'] },
];

// TODO: In production, replace these arrays with Supabase tables:
// - institutions(name)
// - departments(name)
// - streams(department_name, name)
// Then query and feed them into the dropdowns with search.