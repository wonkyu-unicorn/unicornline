/**
 * The Unicorn Graphics loader: four horizontal lines that fill from left to right,
 * top line first, the way an inkjet head lays down a print pass by pass.
 * Registered in theme.ts as the default Loader type ("print"). Styles are in unicorn-graphics.css.
 */
import { Box, type MantineLoaderComponent } from '@mantine/core';

export const PrintLoader: MantineLoaderComponent = ({ className, ...others }) => (
  <Box component="span" className={['ug-print-loader', className].filter(Boolean).join(' ')} {...others}>
    <span className="ug-print-loader-line" />
    <span className="ug-print-loader-line" />
    <span className="ug-print-loader-line" />
    <span className="ug-print-loader-line" />
  </Box>
);
PrintLoader.displayName = 'UnicornGraphics/PrintLoader';
