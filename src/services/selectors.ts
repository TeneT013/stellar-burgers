import type { RootState } from './store';
import type {
  TUser,
  TIngredient,
  TOrder,
  TConstructorState,
  TFeedState,
} from '@/utils/types';

export const isAuthCheckedSelector = (state: RootState): boolean =>
  state.user.isAuthChecked;

export const userDataSelector = (state: RootState): TUser | null => state.user.user;

export const ingredientsSelector = (state: RootState): TIngredient[] =>
  state.ingredients.ingredients;

export const ingredientsLoadingSelector = (state: RootState): boolean =>
  state.ingredients.isLoading;

export const ingredientsErrorSelector = (state: RootState): string | null =>
  state.ingredients.error;

export const orderRequestSelector = (state: RootState): boolean =>
  state.order.orderRequest;

export const orderModalDataSelector = (state: RootState): TOrder | null =>
  state.order.orderModalData;

export const constructorItemsSelector = (state: RootState): TConstructorState =>
  state.burgerConstructor;

export const orderInfoSelector = (state: RootState): TOrder | null =>
  state.order.orderInfo;

export const orderInfoLoadingSelector = (state: RootState): boolean =>
  state.order.orderInfoLoading;

export const orderInfoErrorSelector = (state: RootState): string | null =>
  state.order.orderInfoError;

export const feedOrdersSelector = (state: RootState): TOrder[] => state.feed.orders;

export const feedLoadingSelector = (state: RootState): boolean => state.feed.isLoading;

export const userOrdersSelector = (state: RootState): TOrder[] => state.order.userOrders;

export const userErrorSelector = (state: RootState): string | null => state.user.error;

export const feedSelector = (state: RootState): TFeedState => state.feed;
