import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { AppRouter } from './routers';
import { refreshUserThunk, setGuestSession } from '../entities/user';

function AppContent() {
    const dispatch = useDispatch();

    const accessToken = localStorage.getItem('accessToken');

    useEffect(() => {
        if (accessToken) {
            dispatch(refreshUserThunk());
        } else {
            dispatch(setGuestSession());
        }
    }, [dispatch, accessToken]);

    return <AppRouter />;
}

export default AppContent;
