import { useState } from 'react';

export function useSearch() {
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleSearchModal = () => setShowSearchModal(!showSearchModal);
  const closeSearchModal = () => setShowSearchModal(false);

  return { showSearchModal, toggleSearchModal, closeSearchModal, searchQuery, setSearchQuery };
}
