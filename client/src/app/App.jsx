import { ThemeProvider } from '@emotion/react';
import { Toaster } from 'react-hot-toast';

import { StoreProvider } from './providers';
import { theme } from '../shared/config';
import AppContent from './AppContent';

function App() {
    return (
        <ThemeProvider theme={theme}>
            <Toaster
                position="top-center"
                reverseOrder={false}
                toastOptions={{
                    duration: 4000,
                    style: {
                        maxWidth: '420px',
                        minHeight: '52px',
                        padding: '14px 18px',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: '12px',
                        background: '#18212f',
                        color: '#f8fafc',
                        fontSize: '15px',
                        fontWeight: 600,
                        boxShadow: '0 12px 30px rgba(15, 23, 42, 0.24)',
                    },
                    success: {
                        iconTheme: {
                            primary: '#22c55e',
                            secondary: '#18212f',
                        },
                    },
                    error: {
                        iconTheme: {
                            primary: '#ef4444',
                            secondary: '#18212f',
                        },
                    },
                    loading: {
                        iconTheme: {
                            primary: '#60a5fa',
                            secondary: '#18212f',
                        },
                    },
                }}
            />
            <StoreProvider>
                <AppContent />
            </StoreProvider>
        </ThemeProvider>
    );
}

export default App;
