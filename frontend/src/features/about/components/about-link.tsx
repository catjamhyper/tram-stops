import { OpenInNew } from '@mui/icons-material';
import { Link } from '@mui/material';

export const AboutLink = ({ text, url }: { text: string; url: string }) => (
    <Link
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        sx={{
            fontWeight: 'bold',
            display: 'inline-flex',
            alignItems: 'center',
        }}
    >
        {text}
        <OpenInNew sx={{ fontSize: 12, ml: 0.5 }} />
    </Link>
);
