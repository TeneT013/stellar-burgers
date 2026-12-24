import { getUserOrdersThunk } from '@/services/orderSlice';
import { userOrdersSelector } from '@/services/selectors';
import { ProfileOrdersUI } from '@ui-pages';
import { useEffect } from 'react';

import { useDispatch, useSelector } from '../../services/store';

export const ProfileOrders = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const orders = useSelector(userOrdersSelector);

  useEffect(() => {
    void dispatch(getUserOrdersThunk());
  }, [dispatch]);

  return <ProfileOrdersUI orders={orders} />;
};
