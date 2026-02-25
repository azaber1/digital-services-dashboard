import { render, screen } from '@testing-library/react';
import React from 'react';
import { CaseList } from './CaseList';

const demoCases = [
  {
    id: '1',
    claimantName: 'John Doe',
    benefitType: 'Disability',
    status: 'Pending Review',
    submittedAt: new Date().toISOString(),
    priorityScore: 0.8
  }
];

test('renders claims table with headings', () => {
  render(<CaseList cases={demoCases} selectedId={null} onSelect={() => {}} />);
  expect(screen.getByRole('table', { name: /claims/i })).toBeInTheDocument();
  expect(screen.getByRole('columnheader', { name: /claimant/i })).toBeInTheDocument();
  expect(screen.getByText('John Doe')).toBeInTheDocument();
});

