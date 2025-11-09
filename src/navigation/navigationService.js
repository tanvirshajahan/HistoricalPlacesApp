import { createNavigationContainerRef } from '@react-navigation/native';
export const navigationRef = createNavigationContainerRef();

export function navigate(name, params) {
  if (navigationRef.isReady()) {
    console.log('✅ Navigating to:', name, params);
    navigationRef.navigate(name, params);
  } else {
    console.warn('⚠️ Navigation not ready yet, retrying...');
    const timer = setInterval(() => {
      if (navigationRef.isReady()) {
        clearInterval(timer);
        console.log('✅ Retried navigation to:', name, params);
        navigationRef.navigate(name, params);
      }
    }, 200);
  }
}

