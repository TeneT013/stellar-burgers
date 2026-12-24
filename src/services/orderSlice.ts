import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { orderBurgerApi, getOrderByNumberApi, getOrdersApi } from '../utils/burger-api';

import type { TOrder } from '@utils-types';

type OrderState = {
  orderRequest: boolean;
  orderModalData: TOrder | null;
  error: string | null;
  orderInfo: TOrder | null;
  orderInfoLoading: boolean;
  orderInfoError: string | null;
  userOrders: TOrder[];
  userOrdersLoading: boolean;
  userOrdersError: string | null;
};

const initialState: OrderState = {
  orderRequest: false,
  orderModalData: null,
  error: null,
  orderInfo: null,
  orderInfoLoading: false,
  orderInfoError: null,
  userOrders: [],
  userOrdersLoading: false,
  userOrdersError: null,
};

export const createOrderThunk = createAsyncThunk(
  'order/createOrder',
  async (ingredients: string[]) => {
    const response = await orderBurgerApi(ingredients);
    return response.order;
  }
);

export const getOrderByNumberThunk = createAsyncThunk(
  'order/getOrderByNumber',
  async (number: number) => {
    const response = await getOrderByNumberApi(number);

    if (!response.success || !response.orders.length) {
      throw new Error('Заказ не найден');
    }

    return response.orders[0];
  }
);

export const getUserOrdersThunk = createAsyncThunk('order/getUserOrders', async () => {
  const orders = await getOrdersApi();
  return orders;
});

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearOrderModal: (state) => {
      state.orderModalData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrderThunk.pending, (state) => {
        state.orderRequest = true;
        state.error = null;
      })
      .addCase(createOrderThunk.fulfilled, (state, action) => {
        state.orderRequest = false;
        state.orderModalData = action.payload;
      })
      .addCase(createOrderThunk.rejected, (state, action) => {
        state.orderRequest = false;
        state.error = action.error.message ?? 'Не удалось оформить заказ';
      })
      .addCase(getOrderByNumberThunk.pending, (state) => {
        state.orderInfoLoading = true;
        state.orderInfoError = null;
        state.orderInfo = null;
      })
      .addCase(getOrderByNumberThunk.fulfilled, (state, action) => {
        state.orderInfoLoading = false;
        state.orderInfo = action.payload;
      })
      .addCase(getOrderByNumberThunk.rejected, (state, action) => {
        state.orderInfoLoading = false;
        state.orderInfoError = action.error.message ?? 'Не удалось загрузить заказ';
      })

      .addCase(getUserOrdersThunk.pending, (state) => {
        state.userOrdersLoading = true;
        state.userOrdersError = null;
      })
      .addCase(getUserOrdersThunk.fulfilled, (state, action) => {
        state.userOrdersLoading = false;
        state.userOrders = action.payload;
      })
      .addCase(getUserOrdersThunk.rejected, (state, action) => {
        state.userOrdersLoading = false;
        state.userOrdersError =
          action.error.message ?? 'Ошибка загрузки истории заказов';
      });
  },
});

export const { clearOrderModal } = orderSlice.actions;

export default orderSlice.reducer;
