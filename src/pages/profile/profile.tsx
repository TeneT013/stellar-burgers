import { userDataSelector } from '@/services/selectors';
import { updateUserThunk } from '@/services/userSlice';
import { ProfileUI } from '@ui-pages';
import { type SyntheticEvent, useEffect, useState } from 'react';

import { useSelector, useDispatch } from '../../services/store';

export const Profile = (): React.JSX.Element => {
  const user = useSelector(userDataSelector);
  const dispatch = useDispatch();

  const [formValue, setFormValue] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    password: '',
  });

  useEffect(() => {
    setFormValue((prevState) => ({
      ...prevState,
      name: user?.name ?? '',
      email: user?.email ?? '',
    }));
  }, [user]);

  const isFormChanged =
    formValue.name !== user?.name ||
    formValue.email !== user?.email ||
    !!formValue.password;

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault();

    const data = {
      name: formValue.name,
      email: formValue.email,
      ...(formValue.password && { password: formValue.password }),
    };

    void dispatch(updateUserThunk(data))
      .unwrap()
      .then(() => {
        setFormValue((prevState) => ({
          ...prevState,
          password: '',
        }));
      })
      .catch(() => {
        // Ошибка сохранения обрабатывается в userSlice
      });
  };

  const handleCancel = (e: SyntheticEvent): void => {
    e.preventDefault();
    setFormValue({
      name: user?.name ?? '',
      email: user?.email ?? '',
      password: '',
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setFormValue((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <ProfileUI
      formValue={formValue}
      isFormChanged={isFormChanged}
      handleCancel={handleCancel}
      handleSubmit={handleSubmit}
      handleInputChange={handleInputChange}
    />
  );
};
