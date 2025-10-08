// src/App.tsx (النسخة الكاملة مع React Router DOM)

import * as React from 'react';
import { 
    ThemeProvider, 
    createTheme, 
    CssBaseline, 
} from '@mui/material';
import type { PaletteMode} from '@mui/material' 
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { BrowserRouter } from 'react-router-dom'; // 💡 استيراد مهم للـ Routing

// استيراد ملف التوجيه الجديد
import AppRoutes from './AppRoutes'; 

// 💡 تعريف الـ Context لتمرير دالة التبديل (Toggle)
export const ColorModeContext = React.createContext({ toggleColorMode: () => {} });

// دالة لإنشاء الثيم بناءً على الوضع (Light/Dark)
const getAppTheme = (mode: PaletteMode) => createTheme({
    palette: {
        mode,
        primary: {
            main: '#1976d2',
        },
        background: {
            default: mode === 'light' ? '#f4f6f8' : '#121212',
            paper: mode === 'light' ? '#ffffff' : '#1e1e1e',
        }
    },
    typography: {
        fontFamily: 'Roboto, Arial, sans-serif',
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    margin: 0,
                    padding: 0,
                    overflowX: 'hidden', 
                },
                '#root': {
                    minHeight: '100vh',
                }
            }
        }
    }
});

function App() {
    const [mode, setMode] = React.useState<PaletteMode>('dark');

    const colorMode = React.useMemo(
        () => ({
            toggleColorMode: () => {
                setMode((prevMode: PaletteMode) =>
                    (prevMode === 'dark' ? 'light' : 'dark'),
                );
            },
        }),
        [],
    );

    const theme = React.useMemo(() => getAppTheme(mode), [mode]);

    return (
        <ColorModeContext.Provider value={colorMode}>
            <ThemeProvider theme={theme}>
                <CssBaseline /> 
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    
                    {/* 💡 هنا نستخدم BrowserRouter لتفعيل الـ Routing */}
                    <BrowserRouter>
                        <AppRoutes />
                    </BrowserRouter>

                </LocalizationProvider>
            </ThemeProvider>
        </ColorModeContext.Provider>
    );
}

export default App;