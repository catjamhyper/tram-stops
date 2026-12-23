import { useColorScheme, Tooltip, IconButton } from '@mui/material';
import { DarkModeOutlined, LightModeOutlined } from '@mui/icons-material';

export function ThemeToggle() {
    const { mode, setMode } = useColorScheme();

    if (!mode) return null;

    return (
        <Tooltip title={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}>
            <IconButton
                onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
                size="small"
                sx={{ color: 'text.secondary' }}
            >
                {mode === 'dark' ? <LightModeOutlined /> : <DarkModeOutlined />}
            </IconButton>
        </Tooltip>
    );
}
