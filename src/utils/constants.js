export const STATES = [
'All',
'Bihar',
'Uttar Pradesh',
'Maharashtra',
'Karnataka',
'Delhi'
]


export const ELECTIONS = [
{
id: 'lok-sabha-2029',
name: 'Lok Sabha General Election 2029',
level: 'National',
description: 'Parliamentary election for all constituencies across India.',
status: 'ongoing',
state: 'All',
city: 'All',
candidates: [
{ id: 'c1', name: 'Priya Verma', party: 'Party A', symbol: '🌟' },
{ id: 'c2', name: 'Rahul Singh', party: 'Party B', symbol: '🌿' }
]
},
{
id: 'bihar-assembly-2028',
name: 'Bihar Assembly Election 2028',
level: 'State',
description: 'State legislative assembly election for Bihar.',
status: 'upcoming',
state: 'Bihar',
city: 'All',
candidates: [
{ id: 'c3', name: 'Suresh Yadav', party: 'Party Z', symbol: '⚙️' },
{ id: 'c4', name: 'Anita Kumari', party: 'Party K', symbol: '🚀' }
]
}
]