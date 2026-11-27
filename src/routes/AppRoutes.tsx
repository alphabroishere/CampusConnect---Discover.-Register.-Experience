import { Routes, Route } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { EventsPage } from '../pages/EventsPage';
import { EventDetailPage } from '../pages/EventDetailPage';
import { AuthPage } from '../pages/AuthPage';
import { OrganizerPage } from '../pages/OrganizerPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/events/:slug" element={<EventDetailPage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route path="/organizer" element={<OrganizerPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
