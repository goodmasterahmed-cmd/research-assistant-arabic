'use client';

import React, { createContext, useContext, useState, useSyncExternalStore, ReactNode } from 'react';

// Countries database with research databases
export const countriesData: Record<string, {
  name: string;
  nameEn: string;
  flag: string;
  language: string;
  databases: Array<{ name: string; url: string }>;
  universities: string[];
  researchCenters: string[];
}> = {
  EG: {
    name: 'مصر',
    nameEn: 'Egypt',
    flag: '🇪🇬',
    language: 'ar',
    databases: [
      { name: 'اتحاد مكتبات الجامعات المصرية', url: 'https://srv3.eulc.edu.eg' },
      { name: 'دار الكتب والوثائق القومية', url: 'https://www.darelkutub.gov.eg' },
      { name: 'المكتبة الرقمية المصرية', url: 'https://www.eulc.edu.eg' },
    ],
    universities: ['جامعة القاهرة', 'جامعة الإسكندرية', 'جامعة عين شمس', 'جامعة أسيوط'],
    researchCenters: ['المركز القومي للبحوث', 'مركز البحوث الزراعية'],
  },
  SA: {
    name: 'السعودية',
    nameEn: 'Saudi Arabia',
    flag: '🇸🇦',
    language: 'ar',
    databases: [
      { name: 'مكتبة الملك فهد الوطنية', url: 'https://www.kfnl.gov.sa' },
      { name: 'الرباط السعودي للمعلومات', url: 'https://www.sri.edu.sa' },
    ],
    universities: ['جامعة الملك سعود', 'جامعة الملك عبدالعزيز'],
    researchCenters: ['مدينة الملك عبدالعزيز للعلوم والتقنية'],
  },
  AE: {
    name: 'الإمارات',
    nameEn: 'UAE',
    flag: '🇦🇪',
    language: 'ar',
    databases: [
      { name: 'مكتبة جامعة الإمارات', url: 'https://www.uaeu.ac.ae/library' },
    ],
    universities: ['جامعة الإمارات', 'جامعة خليفة'],
    researchCenters: ['مركز أبحاث الطاقة'],
  },
  US: {
    name: 'الولايات المتحدة',
    nameEn: 'United States',
    flag: '🇺🇸',
    language: 'en',
    databases: [
      { name: 'Library of Congress', url: 'https://www.loc.gov' },
      { name: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov' },
      { name: 'Google Scholar', url: 'https://scholar.google.com' },
    ],
    universities: ['Harvard University', 'MIT', 'Stanford University'],
    researchCenters: ['NASA', 'NIH', 'NSF'],
  },
  GB: {
    name: 'المملكة المتحدة',
    nameEn: 'United Kingdom',
    flag: '🇬🇧',
    language: 'en',
    databases: [
      { name: 'British Library', url: 'https://www.bl.uk' },
    ],
    universities: ['University of Oxford', 'University of Cambridge'],
    researchCenters: ['The Royal Society'],
  },
};

export const languagesData: Record<string, {
  name: string;
  nameEn: string;
  direction: 'rtl' | 'ltr';
}> = {
  ar: { name: 'العربية', nameEn: 'Arabic', direction: 'rtl' },
  en: { name: 'English', nameEn: 'English', direction: 'ltr' },
  fr: { name: 'Français', nameEn: 'French', direction: 'ltr' },
  de: { name: 'Deutsch', nameEn: 'German', direction: 'ltr' },
};

interface UserSettings {
  country: string;
  language: string;
}

interface UserSettingsContextType {
  settings: UserSettings;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  countryData: typeof countriesData[string];
  languageData: typeof languagesData[string];
  isRTL: boolean;
}

const UserSettingsContext = createContext<UserSettingsContextType | undefined>(undefined);

// Safe hydration helpers for SSR
const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function UserSettingsProvider({ children }: { children: ReactNode }) {
  // Use useSyncExternalStore for safe SSR hydration
  const isClient = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
  
  const [settings, setSettings] = useState<UserSettings>({ country: 'EG', language: 'ar' });

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const countryData = countriesData[settings.country] || countriesData.EG;
  const languageData = languagesData[settings.language] || languagesData.ar;
  const isRTL = languageData.direction === 'rtl';

  // Return a consistent state during SSR
  if (!isClient) {
    return (
      <UserSettingsContext.Provider value={{ 
        settings: { country: 'EG', language: 'ar' }, 
        updateSettings: () => {}, 
        countryData: countriesData.EG, 
        languageData: languagesData.ar,
        isRTL: true 
      }}>
        {children}
      </UserSettingsContext.Provider>
    );
  }

  return (
    <UserSettingsContext.Provider value={{ 
      settings, 
      updateSettings, 
      countryData, 
      languageData,
      isRTL 
    }}>
      {children}
    </UserSettingsContext.Provider>
  );
}

export function useUserSettings() {
  const context = useContext(UserSettingsContext);
  if (context === undefined) {
    throw new Error('useUserSettings must be used within a UserSettingsProvider');
  }
  return context;
}

export { countriesData, languagesData };
