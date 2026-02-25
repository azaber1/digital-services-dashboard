// Simple in-memory repository that mimics a PostgreSQL-backed data access layer.
// In a real deployment, these functions would issue SQL queries using pg or an ORM.

const users = [
  {
    id: 'u1',
    name: 'Case Worker Jane',
    email: 'jane.worker@ssa.gov',
    role: 'CASE_WORKER',
    password: 'Password123!' // demo only; never store plain passwords in production
  },
  {
    id: 'u2',
    name: 'Supervisor Sam',
    email: 'sam.supervisor@ssa.gov',
    role: 'SUPERVISOR',
    password: 'Password123!'
  }
];

const cases = [
  {
    id: 'c1',
    claimantName: 'John Doe',
    benefitType: 'Disability',
    status: 'Pending Review',
    submittedAt: '2026-02-10T12:00:00Z',
    priorityScore: 0.7,
    flags: ['Long wait time', 'High impact']
  },
  {
    id: 'c2',
    claimantName: 'Mary Smith',
    benefitType: 'Retirement',
    status: 'In Progress',
    submittedAt: '2026-02-18T09:30:00Z',
    priorityScore: 0.4,
    flags: []
  }
];

export async function findUserByEmail(email) {
  return users.find((u) => u.email === email) || null;
}

export async function getCases() {
  return cases;
}

export async function getCaseById(id) {
  return cases.find((c) => c.id === id) || null;
}

export async function updateCaseStatus(id, status) {
  const existing = cases.find((c) => c.id === id);
  if (!existing) return null;
  existing.status = status;
  return existing;
}

