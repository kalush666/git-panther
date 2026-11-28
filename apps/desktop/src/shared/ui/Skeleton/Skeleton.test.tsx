import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  it('announces what is loading', () => {
    render(<Skeleton label="Loading commits" rows={3} />);
    expect(screen.getByRole('status', { name: 'Loading commits' })).toBeInTheDocument();
  });
});
