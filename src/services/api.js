import { ELECTIONS as INITIAL } from '../utils/constants'


const STORAGE_ELECTIONS = 'voting_elections'
const STORAGE_VOTES = 'voting_votes'


function getElections() {
const raw = localStorage.getItem(STORAGE_ELECTIONS)
if (raw) return JSON.parse(raw)
localStorage.setItem(STORAGE_ELECTIONS, JSON.stringify(INITIAL))
return INITIAL
}


function saveElections(e) {
localStorage.setItem(STORAGE_ELECTIONS, JSON.stringify(e))
}

export function fetchElections() {
return Promise.resolve(getElections())
}


export function fetchElectionById(id) {
const list = getElections()
const found = list.find((e) => e.id === id)
return Promise.resolve(found)
}


export function submitVote(electionId, userId, candidateId) {
// Simple prevention: one vote per user per election
const votesRaw = localStorage.getItem(STORAGE_VOTES)
const votes = votesRaw ? JSON.parse(votesRaw) : []
const already = votes.find(
(v) => v.electionId === electionId && v.userId === userId
)
if (already) {
return Promise.reject(new Error('User already voted in this election'))
}


const vote = { electionId, userId, candidateId, ts: Date.now() }
votes.push(vote)
localStorage.setItem(STORAGE_VOTES, JSON.stringify(votes))


// Return updated tally
return Promise.resolve(vote)
}

export function fetchVotesForElection(electionId) {
const votesRaw = localStorage.getItem(STORAGE_VOTES)
const votes = votesRaw ? JSON.parse(votesRaw) : []
return Promise.resolve(votes.filter((v) => v.electionId === electionId))
}


export function fetchUserVotes(userId) {
const votesRaw = localStorage.getItem(STORAGE_VOTES)
const votes = votesRaw ? JSON.parse(votesRaw) : []
return Promise.resolve(votes.filter((v) => v.userId === userId))
}