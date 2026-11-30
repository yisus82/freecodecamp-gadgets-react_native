import AuthProvider from '@/providers/AuthProvider';
import { Stack } from 'expo-router';
import { ToastProvider } from 'react-native-toast-notifications';

const RootLayout = () => (
  <ToastProvider>
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name='cart'
          options={{
            presentation: 'formSheet',
          }}
        />
      </Stack>
    </AuthProvider>
  </ToastProvider>
);

export default RootLayout;
