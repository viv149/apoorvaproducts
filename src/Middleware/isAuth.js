"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';

const authGuard = (WrappedComponent) => {
  return function AuthGuard(props) {
    const router = useRouter();
    const { isLoggedIn } = useSelector(state => state.auth);

    useEffect(() => {
      if (!isLoggedIn) {
        router.push('/login');
      }
    }, [isLoggedIn, router]);

    if (!isLoggedIn) {
      return null; // or a loading spinner
    }

    return <WrappedComponent {...props} />;
  };
};

export default authGuard;
