import { ThemeProvider } from '@emotion/react';
import { StoreProvider } from './providers';
import { AppRouter } from './routers';
import { theme } from '../shared/config';

function App() {
    return (
        <ThemeProvider theme={theme}>
            <StoreProvider>
                <AppRouter />
            </StoreProvider>
        </ThemeProvider>
    );
}

export default App;
