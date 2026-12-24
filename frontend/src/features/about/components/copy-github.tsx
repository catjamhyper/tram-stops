import { Typography } from '@mui/material';
import { AboutLink } from './about-link';
import { GITHUB_URL } from '../constants';

export const CopyGithub = () => {
    return (
        <Typography variant="caption">
            view the source code on{' '}
            <AboutLink text={'github'} url={GITHUB_URL} />.
        </Typography>
    );
};
