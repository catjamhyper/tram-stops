import { Box, Link } from '@mui/material';

export const NavBar = ({ current }: { current: 'home' | 'about' }) => {
    const isCurrent = (page: string, link: string) => {
        return page === link;
    };

    return (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
            <Link
                href="/"
                sx={{
                    color: 'text.primary',
                    fontSize: 11,
                    textDecoration: isCurrent(current, 'home')
                        ? 'underline'
                        : 'none',
                }}
            >
                {isCurrent(current, 'home') ? '(home)' : 'home'}
            </Link>
            <Link
                href="/about"
                sx={{
                    color: 'text.primary',
                    fontSize: 11,
                    textDecoration: isCurrent(current, 'about')
                        ? 'underline'
                        : 'none',
                }}
            >
                {isCurrent(current, 'about') ? '(about)' : 'about'}
            </Link>
        </Box>
    );
};
