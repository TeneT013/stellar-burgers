import { logoutUserThunk } from '@/services/userSlice';
import { ProfileMenuUI } from '@ui';
import { useLocation } from 'react-router-dom';

import { useDispatch } from '../../services/store';

export const ProfileMenu = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  const handleLogout = (): void => {
    void dispatch(logoutUserThunk());
  };

  return <ProfileMenuUI handleLogout={handleLogout} pathname={pathname} />;
};
