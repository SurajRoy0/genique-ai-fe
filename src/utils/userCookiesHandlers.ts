import Cookies from 'js-cookie';
import { userStore } from '@/store/useStore';
import { get } from './apiHandlers';
import { errorToast } from './toasters';
import { IUser } from '@/interfaces';



export const handleLoginData = (userData: {user:IUser, accessToken: string, refreshToken: string}) => {

  Cookies.set('clientUserData', JSON.stringify(userData.user));
  Cookies.set('accessToken', userData.accessToken);
  Cookies.set('refreshToken', userData.refreshToken);
  const setUser = userStore.getState().setUser;
  setUser(userData.user);
};

export const handleLogoutData = () => {
  Cookies.remove('clientUserData');
  const resetUser = userStore.getState().resetUser;
  resetUser();
  Cookies.remove('accessToken');
  Cookies.remove('refreshToken');
};

export const rehydrateUser = async (fetchFresh = false) => {
  const setUser = userStore.getState().setUser;

  if (fetchFresh) {
    try {
      const { data, success, message } = await get(`/users/me`);

      if (success && data) {
        setUser(data);
        Cookies.set('clientUserData', JSON.stringify(data));
        return data
      } else {
        errorToast("Error!", message || "Failed to fetch user data.");
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || "Fetch failed, please try again.";
      errorToast("Error!", errorMessage);
    }
  } else {
    const userCookie = Cookies.get('clientUserData');
    if (userCookie) {
      try {
        const userData:IUser = JSON.parse(userCookie);
        setUser(userData);
      } catch (error) {
        console.error('Failed to parse user cookie', error);
      }
    }
  }
};



// export const rehydrateUser = () => {
//   const userCookie = Cookies.get('clientUserData');
//   if (userCookie) {
//     try {
//       const userData: User = JSON.parse(userCookie);
//       const setUser = userStore.getState().setUser;
//       setUser(userData);
//     } catch (error) {
//       console.error('Failed to parse user cookie', error);
//     }
//   }
// };

