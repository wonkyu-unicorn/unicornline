import type { MantineLoaderComponent } from '@mantine/core';

/**
 * Ink UI's loader: three dots printed one after another, left to right, then cleared, a new
 * process ink each round (cyan, magenta, yellow, black). Drawn in theme/ink.css ("the loader").
 * Registered in theme.ts as Mantine's loader type "ink", so <Loader type="ink" /> and a button's
 * loaderProps={{ type: 'ink' }} draw it at Mantine's sizes.
 */
export const InkLoader: MantineLoaderComponent = ({ className, ...others }) => (
  <span className={className ? `ink-loader ${className}` : 'ink-loader'} {...others}>
    <span className="ink-loader-dot" />
    <span className="ink-loader-dot" />
    <span className="ink-loader-dot" />
  </span>
);
