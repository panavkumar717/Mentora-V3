import { useState } from 'react';

export function useNotifications() {
  const [showNotifications, setShowNotifications] = useState(false);

  const toggleNotifications = () => setShowNotifications(!showNotifications);
  const closeNotifications = () => setShowNotifications(false);

  return { showNotifications, toggleNotifications, closeNotifications };
}
