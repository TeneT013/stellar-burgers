import { configureStore } from '@reduxjs/toolkit';

import { getIngredientsApi } from '../utils/burger-api';
import reducer, { getIngredientsThunk } from './ingredientsSlice';

const initial = { ingredients: [], isLoading: false, error: null };
const loading = { ...initial, isLoading: true };
const ingredients = [
  {
    _id: 'bun',
    name: 'Лунная булка',
    type: 'bun',
    price: 100,
    proteins: 5,
    fat: 4,
    carbohydrates: 12,
    calories: 104,
    image: '/logo.svg',
    image_large: '/logo.svg',
    image_mobile: '/logo.svg',
  },
];

describe('ingredients', () => {
  test('возвращает начальное состояние для неизвестного действия', () => {
    expect(reducer(undefined, { type: 'UNKNOWN' })).toEqual(initial);
  });
  test('pending запускает загрузку и сбрасывает предыдущую ошибку', () => {
    const action = getIngredientsThunk.pending('request', undefined);
    expect(reducer({ ...initial, error: 'Ошибка сети' }, action)).toEqual(loading);
  });
  test('fulfilled сохраняет ингредиенты и завершает загрузку', () => {
    const action = getIngredientsThunk.fulfilled(ingredients, 'request', undefined);
    expect(reducer(loading, action)).toEqual({ ...initial, ingredients });
  });
  test('rejected завершает загрузку и сохраняет сообщение ошибки', () => {
    const action = getIngredientsThunk.rejected(
      new Error('Ошибка сети'),
      'request',
      undefined
    );
    expect(reducer(loading, action)).toEqual({ ...initial, error: 'Ошибка сети' });
  });
  test('rejected без сообщения использует стандартный текст', () => {
    const action = { type: getIngredientsThunk.rejected.type, error: {} };
    expect(reducer(loading, action)).toEqual({
      ...initial,
      error: 'Ошибка загрузки ингредиентов',
    });
  });
});

jest.mock('../utils/burger-api', () => ({ getIngredientsApi: jest.fn() }));

test('getIngredientsThunk загружает ингредиенты из API в хранилище', async () => {
  jest.mocked(getIngredientsApi).mockResolvedValueOnce(ingredients);
  const store = configureStore({ reducer });
  await store.dispatch(getIngredientsThunk());
  expect(store.getState()).toEqual({ ...initial, ingredients });
});
