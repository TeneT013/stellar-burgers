import { getOrderByNumberThunk } from '@/services/orderSlice';
import {
  ingredientsSelector,
  orderInfoSelector,
  orderInfoLoadingSelector,
  orderInfoErrorSelector,
  feedOrdersSelector,
  userOrdersSelector,
} from '@/services/selectors';
import { Preloader, OrderInfoUI } from '@ui';
import { useMemo, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';

import { useSelector, useDispatch } from '../../services/store';

import type { TIngredient, TLocationState } from '@utils-types';

import styles from '../app/app.module.css';

export const OrderInfo = (): React.JSX.Element => {
  const { number } = useParams<{ number: string }>();
  const dispatch = useDispatch();

  const orderData = useSelector(orderInfoSelector);
  const feedOrders = useSelector(feedOrdersSelector);
  const userOrders = useSelector(userOrdersSelector);
  const ingredients = useSelector(ingredientsSelector);
  const isLoading = useSelector(orderInfoLoadingSelector);
  const error = useSelector(orderInfoErrorSelector);

  const orderNumber = Number(number);

  const existingOrder = [...feedOrders, ...userOrders].find(
    (order) => order.number === orderNumber
  );

  const currentOrder =
    existingOrder ?? (orderData?.number === orderNumber ? orderData : null);

  useEffect(() => {
    if (number && !existingOrder && orderData?.number !== orderNumber) {
      void dispatch(getOrderByNumberThunk(orderNumber));
    }
  }, [dispatch, number, existingOrder, orderData?.number, orderNumber]);

  const location = useLocation();
  const locationState = location.state as TLocationState | null;

  const isModal = Boolean(locationState?.background);

  /* Готовим данные для отображения */
  const orderInfo = useMemo(() => {
    if (!currentOrder || !ingredients.length) return null;

    const date = new Date(currentOrder.createdAt);

    type TIngredientsWithCount = Record<string, TIngredient & { count: number }>;

    const ingredientsInfo = currentOrder.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1,
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...currentOrder,
      ingredientsInfo,
      date,
      total,
    };
  }, [currentOrder, ingredients]);

  if (isLoading && !currentOrder) {
    return <Preloader />;
  }

  if (error && !currentOrder) {
    return <p>{error}</p>;
  }

  if (!orderInfo) {
    return <p>Заказ не найден</p>;
  }

  return (
    <div className={isModal ? undefined : styles.detailPageWrap}>
      {!isModal && (
        <h3 className={`text text_type_main-large ${styles.detailHeader}`}>
          #{String(orderInfo.number).padStart(6, '0')}
        </h3>
      )}

      <OrderInfoUI orderInfo={orderInfo} />
    </div>
  );
};
