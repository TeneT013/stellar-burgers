import reducer, {
  addIngredient,
  clearConstructor,
  moveIngredient,
  removeIngredient,
} from './constructorSlice';

const bun = {
  ...{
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
  id: '1',
};
const filling = { ...bun, _id: 'main', type: 'main', name: 'Котлета', id: '2' };
const second = { ...filling, id: '3' };
const burger = { bun, ingredients: [filling, second] };
const empty = { bun: null, ingredients: [] };

describe('burgerConstructor', () => {
  test('возвращает начальное состояние для неизвестного действия', () => {
    expect(reducer(undefined, { type: 'UNKNOWN' })).toEqual(empty);
  });
  test('добавляет булку и заменяет её, сохраняя начинку', () => {
    expect(reducer(empty, addIngredient(bun))).toEqual({ bun, ingredients: [] });
    const replacement = { ...bun, _id: 'other', id: '4' };
    expect(reducer(burger, addIngredient(replacement))).toEqual({
      ...burger,
      bun: replacement,
    });
  });
  test('добавляет ещё одну порцию начинки', () => {
    expect(reducer({ bun, ingredients: [filling] }, addIngredient(second))).toEqual(
      burger
    );
  });
  test('удаляет только выбранную порцию по id', () => {
    expect(reducer(burger, removeIngredient(filling.id))).toEqual({
      bun,
      ingredients: [second],
    });
  });
  test('перемещает начинку', () => {
    expect(reducer(burger, moveIngredient({ fromIndex: 0, toIndex: 1 }))).toEqual({
      bun,
      ingredients: [second, filling],
    });
  });
  test('игнорирует отсутствующий исходный индекс', () => {
    expect(reducer(burger, moveIngredient({ fromIndex: 5, toIndex: 0 }))).toEqual(
      burger
    );
  });
  test('очищает булку и начинку', () => {
    expect(reducer(burger, clearConstructor())).toEqual(empty);
  });
});
