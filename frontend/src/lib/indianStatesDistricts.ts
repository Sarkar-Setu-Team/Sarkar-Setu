// Curated list of major Indian states with a representative (not exhaustive) set of districts.
// State governments periodically create new districts — treat this as a working starting
// dataset, not an official/complete source. Expandable anytime by adding entries below.

export interface StateOption {
  name: string;
  districts: string[];
}

export const INDIAN_STATES: StateOption[] = [
  { name: 'Uttar Pradesh', districts: ['Lucknow', 'Kanpur Nagar', 'Varanasi', 'Prayagraj', 'Ghaziabad', 'Agra', 'Meerut', 'Bareilly', 'Aligarh', 'Moradabad', 'Gorakhpur', 'Noida (Gautam Buddh Nagar)', 'Sonbhadra', 'Jhansi', 'Firozabad'] },
  { name: 'Maharashtra', districts: ['Mumbai City', 'Mumbai Suburban', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Aurangabad', 'Solapur', 'Kolhapur', 'Amravati', 'Nanded', 'Sangli', 'Satara', 'Latur', 'Akola'] },
  { name: 'Bihar', districts: ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga', 'Purnia', 'Nalanda', 'Begusarai', 'Saran', 'Rohtas', 'West Champaran', 'East Champaran', 'Vaishali', 'Samastipur', 'Madhubani'] },
  { name: 'Rajasthan', districts: ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Bikaner', 'Ajmer', 'Alwar', 'Bharatpur', 'Sikar', 'Bhilwara', 'Pali', 'Nagaur', 'Sri Ganganagar', 'Churu', 'Jaisalmer'] },
  { name: 'Madhya Pradesh', districts: ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Rewa', 'Satna', 'Ratlam', 'Dewas', 'Chhindwara', 'Khargone', 'Vidisha', 'Shivpuri', 'Hoshangabad'] },
  { name: 'Karnataka', districts: ['Bengaluru Urban', 'Bengaluru Rural', 'Mysuru', 'Mangaluru (Dakshina Kannada)', 'Belagavi', 'Hubballi-Dharwad', 'Kalaburagi', 'Ballari', 'Shivamogga', 'Tumakuru', 'Davanagere', 'Udupi', 'Bidar', 'Raichur', 'Vijayapura'] },
  { name: 'Tamil Nadu', districts: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Erode', 'Vellore', 'Thanjavur', 'Dindigul', 'Thoothukudi', 'Kanchipuram', 'Cuddalore', 'Karur', 'Namakkal'] },
  { name: 'Gujarat', districts: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Junagadh', 'Gandhinagar', 'Anand', 'Mehsana', 'Kutch (Bhuj)', 'Navsari', 'Valsad', 'Patan', 'Porbandar'] },
  { name: 'West Bengal', districts: ['Kolkata', 'Howrah', 'North 24 Parganas', 'South 24 Parganas', 'Hooghly', 'Nadia', 'Murshidabad', 'Purba Bardhaman', 'Darjeeling', 'Malda', 'Jalpaiguri', 'Purulia', 'Birbhum', 'Cooch Behar', 'Bankura'] },
  { name: 'Delhi', districts: ['Central Delhi', 'New Delhi', 'North Delhi', 'North East Delhi', 'North West Delhi', 'East Delhi', 'South Delhi', 'South East Delhi', 'South West Delhi', 'West Delhi', 'Shahdara'] },
  { name: 'Punjab', districts: ['Amritsar', 'Ludhiana', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali (SAS Nagar)', 'Hoshiarpur', 'Ferozepur', 'Moga', 'Sangrur', 'Gurdaspur', 'Kapurthala', 'Fatehgarh Sahib', 'Rupnagar', 'Faridkot'] },
  { name: 'Haryana', districts: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Karnal', 'Hisar', 'Rohtak', 'Sonipat', 'Yamunanagar', 'Panchkula', 'Sirsa', 'Kurukshetra', 'Bhiwani', 'Jind', 'Rewari'] },
  { name: 'Kerala', districts: ['Thiruvananthapuram', 'Kochi (Ernakulam)', 'Kozhikode', 'Thrissur', 'Kollam', 'Kannur', 'Alappuzha', 'Kottayam', 'Palakkad', 'Malappuram', 'Idukki', 'Wayanad', 'Pathanamthitta', 'Kasaragod'] },
  { name: 'Odisha', districts: ['Khordha (Bhubaneswar)', 'Cuttack', 'Puri', 'Sambalpur', 'Ganjam', 'Balasore', 'Mayurbhanj', 'Sundargarh', 'Kalahandi', 'Bolangir', 'Koraput', 'Jagatsinghpur', 'Jajpur', 'Dhenkanal'] },
  { name: 'Telangana', districts: ['Hyderabad', 'Rangareddy', 'Warangal Urban', 'Nizamabad', 'Karimnagar', 'Khammam', 'Nalgonda', 'Mahbubnagar', 'Adilabad', 'Medchal-Malkajgiri', 'Siddipet', 'Sangareddy', 'Nagarkurnool', 'Suryapet'] },
];