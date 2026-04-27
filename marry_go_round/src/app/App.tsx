import { RouterProvider } from 'react-router';
import { AuthProvider } from './auth';
import { I18nProvider } from './i18n/I18nProvider';
import { router } from './routes';

export default function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </I18nProvider>
  );
}
