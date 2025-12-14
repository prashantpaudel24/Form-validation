// Minimal demo data — replace with full lists as needed
export const PROVINCES = [
  { id: '1', name: 'Province 1' },
  { id: '2', name: 'Province 2' },
];

export const DISTRICTS_BY_PROVINCE = {
  '1': [ { id: '11', name: 'Kathmandu' }, { id: '12', name: 'Bhaktapur' } ],
  '2': [ { id: '21', name: 'Lalitpur' }, { id: '22', name: 'Kavrepalanchok' } ],
  
};

export const MUNICIPALITIES_BY_DISTRICT = {
  '11': [ { id: '111', name: 'Kathmandu Metropolitan' }, { id: '112', name: 'Kageshwari' } ],
  '12': [ { id: '121', name: 'Bhaktapur Municipality' } ],
  '21': [ { id: '211', name: 'Lalitpur Sub-Metropolitan' } ],
  '22': [ { id: '221', name: 'Banepa' } ],
};