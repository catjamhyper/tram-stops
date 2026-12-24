import { Stack } from '@mui/material';
import { CopyDisclaimer } from './copy-disclaimer';
import { CopyMain } from './copy-main';
import { CopyGithub } from './copy-github';
import { CopySources } from './copy-sources';

export const About = () => (
    <Stack sx={{ gap: 4 }}>
        <CopyMain />
        <CopyDisclaimer />
        <CopySources />
        <CopyGithub />
    </Stack>
);
