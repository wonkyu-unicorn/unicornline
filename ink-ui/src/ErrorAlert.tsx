import type { ReactNode } from 'react';
import { Alert } from '@mantine/core';

/** A problem on the page: printed on a magenta tint, worded in its shade (Ink UI's ink-tone-m),
 *  its title starting "Error:". */
export function ErrorAlert({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Alert className="ink-tone-m" title={`Error: ${title}`}>
      {children}
    </Alert>
  );
}
