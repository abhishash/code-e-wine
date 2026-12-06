
export interface GeneralSettingsType {
    siteName: string;
    tagline: string;
    siteUrl: string;
    description: string;
  }
  
  export interface BrandingSettingsType {
    logo: string;
    favicon: string;
    primaryColor: string;
  }
  
  export interface ContactSettingsType {
    email: string;
    phone: string;
    address: string;
  }
  
  export interface SocialSettingsType {
    facebook: string;
    instagram: string;
    linkedin: string;
    github: string;
  }
  
  export interface SEOSettingsType {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
  }
  
  export interface EmailSettingsType {
    emailNotifications: boolean;
    smtpHost: string;
    smtpPort: number;
    smtpUsername: string;
    smtpPassword?: string;
  }
  
  export interface SystemSettingsType {
    timezone: string;
    maintenanceMode: boolean;
  }
  
  export interface WebsiteSettings {
    general: GeneralSettingsType;
    branding: BrandingSettingsType;
    contact: ContactSettingsType;
    social: SocialSettingsType;
    seo: SEOSettingsType;
    email: EmailSettingsType;
    system: SystemSettingsType;
  }
  


export interface GeneralSettingsType {
  siteName: string;
  tagline: string;
  siteUrl: string;
  description: string;
  logo: string;
  favicon: string;
  language: string;
  timezone: string;
}

export const defaultGeneralSettings: GeneralSettingsType = {
  siteName: "CodeRobo Technologies",
  tagline: "Building Digital Experiences",
  siteUrl: "https://coderobo.com",
  description: "We build modern software solutions and digital experiences.",
  logo: "",
  favicon: "",
  language: "English",
  timezone: "Asia/Kolkata",
};

export interface EmailSettingsType {
  emailNotifications: boolean;
  smtpHost: string;
  smtpPort: number;
  smtpUsername: string;
  // smtpPassword: string;
}

export interface SettingsType {
  email: EmailSettingsType;
}

