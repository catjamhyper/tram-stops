import { useColorScheme, Tooltip, IconButton } from '@mui/material';
import { DarkModeOutlined, LightModeOutlined } from '@mui/icons-material';

export function ThemeToggle() {
    const { mode, setMode } = useColorScheme();

    if (!mode) return null;

    return (
        <Tooltip title={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}>
            <IconButton
                onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
                sx={{
                    color: 'text.secondary',
                    width: 24,
                    height: 24,
                    mt: -0.5,
                }}
            >
                {mode === 'dark' ? (
                    <LightModeOutlined sx={{ fontSize: 18 }} />
                ) : (
                    <DarkModeOutlined sx={{ fontSize: 18 }} />
                )}
            </IconButton>
        </Tooltip>
    );
}
