import { ingredientsSelector } from '@/services/selectors';
import { Preloader, IngredientDetailsUI } from '@ui';
import { useParams, useLocation } from 'react-router-dom';

import { useSelector } from '../../services/store';

import type { TLocationState } from '@/utils/types';

import styles from '../app/app.module.css';

export const IngredientDetails = (): React.JSX.Element => {
  const location = useLocation();
  const locationState = location.state as TLocationState | null;
  const isModal = Boolean(locationState?.background);
  const { id } = useParams<{ id: string }>();
  const ingredients = useSelector(ingredientsSelector);

  const ingredientData = ingredients.find((ingredient) => ingredient._id === id);

  if (!ingredientData) {
    return <Preloader />;
  }

  return (
    <div className={styles.detailPageWrap}>
      {!isModal && (
        <h1 className={`text text_type_main-large ${styles.detailHeader}`}>
          Детали ингредиента
        </h1>
      )}
      <IngredientDetailsUI ingredientData={ingredientData} />
    </div>
  );
};
