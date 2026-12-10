import { userDataSelector } from '@/services/selectors';
import { AppHeaderUI } from '@ui';

import { useSelector } from '../../services/store';

export const AppHeader = (): React.JSX.Element => {
  const user = useSelector(userDataSelector);

  const userName = user?.name;

  return <AppHeaderUI userName={userName} />;
};
