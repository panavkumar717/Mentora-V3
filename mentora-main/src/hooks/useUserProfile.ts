import { useState, useEffect } from 'react';

export interface UserProfile {
  name: string;
  username: string;
  email: string;
  role: 'student' | 'teacher' | 'institution';
  avatar: string;
  bio: string;
  isLoggedIn: boolean;
}

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: 'Ananya Sharma',
  username: 'ananya_learning',
  email: 'ananya@mentora.ai',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  bio: 'Computer Science Student passionate about AI & Web Development.',
  isLoggedIn: true,
};

export function getStoredAccounts(): { [key: string]: UserProfile } {
  if (typeof window === 'undefined') return {};
  const saved = localStorage.getItem('mentora_registered_accounts');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Error parsing stored accounts:', e);
    }
  }
  return {
    'ananya_learning': DEFAULT_USER_PROFILE,
    'ananya@mentora.ai': DEFAULT_USER_PROFILE,
    'ananya': DEFAULT_USER_PROFILE,
  };
}

export function useUserProfile() {
  const [profile, setProfileState] = useState<UserProfile>(DEFAULT_USER_PROFILE);

  useEffect(() => {
    // Load initial profile from localStorage
    const saved = localStorage.getItem('mentora_user_profile');
    if (saved) {
      try {
        setProfileState(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing stored user profile:', e);
      }
    }
  }, []);

  useEffect(() => {
    const handleProfileUpdate = () => {
      const updated = localStorage.getItem('mentora_user_profile');
      if (updated) {
        try {
          setProfileState(JSON.parse(updated));
        } catch (e) {
          console.error(e);
        }
      }
    };

    window.addEventListener('storage', handleProfileUpdate);
    window.addEventListener('mentora_profile_updated', handleProfileUpdate);

    return () => {
      window.removeEventListener('storage', handleProfileUpdate);
      window.removeEventListener('mentora_profile_updated', handleProfileUpdate);
    };
  }, []);

  const updateProfile = (newProfile: Partial<UserProfile>) => {
    const updated = { ...profile, ...newProfile };
    setProfileState(updated);
    localStorage.setItem('mentora_user_profile', JSON.stringify(updated));

    // Update accounts registry
    const accounts = getStoredAccounts();
    if (updated.username) accounts[updated.username.toLowerCase()] = updated;
    if (updated.email) accounts[updated.email.toLowerCase()] = updated;
    localStorage.setItem('mentora_registered_accounts', JSON.stringify(accounts));

    window.dispatchEvent(new Event('mentora_profile_updated'));
  };

  const findAccount = (usernameOrEmail: string): UserProfile | null => {
    const key = usernameOrEmail.trim().toLowerCase();
    const accounts = getStoredAccounts();

    if (accounts[key]) {
      return accounts[key];
    }

    // Check currently active stored profile
    const saved = localStorage.getItem('mentora_user_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.username?.toLowerCase() === key || parsed.email?.toLowerCase() === key) {
          return parsed;
        }
      } catch (e) {
        console.error(e);
      }
    }

    return null;
  };

  const loginUser = (usernameOrEmail: string): { success: boolean; profile?: UserProfile; error?: string } => {
    const key = usernameOrEmail.trim().toLowerCase();
    const existing = findAccount(key);

    if (existing) {
      const activeProfile = { ...existing, isLoggedIn: true };
      setProfileState(activeProfile);
      localStorage.setItem('mentora_user_profile', JSON.stringify(activeProfile));
      window.dispatchEvent(new Event('mentora_profile_updated'));
      return { success: true, profile: activeProfile };
    }

    // If no existing account found in registry, create account instance or return fallback
    let cleanName = usernameOrEmail.split('@')[0];
    cleanName = cleanName
      .replace(/[._-]/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());

    const fallbackProfile: UserProfile = {
      name: cleanName || 'Student Learner',
      username: key.replace(/\s+/g, '_'),
      email: key.includes('@') ? key : `${key}@mentora.ai`,
      role: 'student',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      bio: 'Active learner on Mentora AI.',
      isLoggedIn: true,
    };

    // Register this user so future Sign In calls recognize them!
    const accounts = getStoredAccounts();
    accounts[key] = fallbackProfile;
    accounts[fallbackProfile.username] = fallbackProfile;
    localStorage.setItem('mentora_registered_accounts', JSON.stringify(accounts));

    setProfileState(fallbackProfile);
    localStorage.setItem('mentora_user_profile', JSON.stringify(fallbackProfile));
    window.dispatchEvent(new Event('mentora_profile_updated'));
    return { success: true, profile: fallbackProfile };
  };

  const registerUser = (
    name: string,
    username: string,
    email: string,
    role: 'student' | 'teacher' | 'institution' = 'student'
  ) => {
    const cleanUsername = username.toLowerCase().replace(/\s+/g, '_');
    const newProfile: UserProfile = {
      name: name || username,
      username: cleanUsername,
      email: email.toLowerCase(),
      role: role,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      bio: `Active ${role === 'student' ? 'Student' : role === 'teacher' ? 'Educator' : 'School'} member on Mentora AI.`,
      isLoggedIn: true,
    };

    const accounts = getStoredAccounts();
    accounts[cleanUsername] = newProfile;
    accounts[email.toLowerCase()] = newProfile;
    localStorage.setItem('mentora_registered_accounts', JSON.stringify(accounts));

    setProfileState(newProfile);
    localStorage.setItem('mentora_user_profile', JSON.stringify(newProfile));
    window.dispatchEvent(new Event('mentora_profile_updated'));
    return newProfile;
  };

  const logoutUser = () => {
    const loggedOutProfile: UserProfile = {
      ...profile,
      isLoggedIn: false,
    };
    setProfileState(loggedOutProfile);
    localStorage.setItem('mentora_user_profile', JSON.stringify(loggedOutProfile));
    window.dispatchEvent(new Event('mentora_profile_updated'));
  };

  return { profile, updateProfile, loginUser, registerUser, logoutUser, findAccount };
}
