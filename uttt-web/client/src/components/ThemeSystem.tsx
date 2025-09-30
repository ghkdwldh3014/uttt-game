// Theme System Implementation
import React, { createContext, useContext, useState, useEffect } from 'react';
import styled, { ThemeProvider, createGlobalStyle } from 'styled-components';

export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    accent: string;
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  gradients: {
    primary: string;
    secondary: string;
    background: string;
  };
  shadows: {
    small: string;
    medium: string;
    large: string;
  };
  borderRadius: {
    small: string;
    medium: string;
    large: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  typography: {
    fontFamily: string;
    fontSize: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
      xxl: string;
    };
    fontWeight: {
      light: number;
      normal: number;
      medium: number;
      bold: number;
    };
  };
}

const themes: Record<string, Theme> = {
  classic: {
    name: '클래식',
    colors: {
      primary: '#2C3E50',
      secondary: '#34495E',
      background: '#ECF0F1',
      surface: '#FFFFFF',
      text: '#2C3E50',
      textSecondary: '#7F8C8D',
      accent: '#3498DB',
      success: '#27AE60',
      warning: '#F39C12',
      error: '#E74C3C',
      info: '#3498DB',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #2C3E50, #34495E)',
      secondary: 'linear-gradient(135deg, #3498DB, #2980B9)',
      background: 'linear-gradient(135deg, #ECF0F1, #BDC3C7)',
    },
    shadows: {
      small: '0 2px 4px rgba(0, 0, 0, 0.1)',
      medium: '0 4px 8px rgba(0, 0, 0, 0.15)',
      large: '0 8px 16px rgba(0, 0, 0, 0.2)',
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px',
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
    },
    typography: {
      fontFamily: '"Inter", sans-serif',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        xxl: '1.5rem',
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        bold: 700,
      },
    },
  },
  dark: {
    name: '다크',
    colors: {
      primary: '#1A1A1A',
      secondary: '#2D2D2D',
      background: '#0F0F0F',
      surface: '#1A1A1A',
      text: '#FFFFFF',
      textSecondary: '#B0B0B0',
      accent: '#667EEA',
      success: '#4CAF50',
      warning: '#FF9800',
      error: '#F44336',
      info: '#2196F3',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #667EEA, #764BA2)',
      secondary: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)',
      background: 'linear-gradient(135deg, #0F0F0F, #1A1A1A)',
    },
    shadows: {
      small: '0 2px 4px rgba(0, 0, 0, 0.3)',
      medium: '0 4px 8px rgba(0, 0, 0, 0.4)',
      large: '0 8px 16px rgba(0, 0, 0, 0.5)',
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px',
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
    },
    typography: {
      fontFamily: '"Inter", sans-serif',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        xxl: '1.5rem',
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        bold: 700,
      },
    },
  },
  neon: {
    name: '네온',
    colors: {
      primary: '#00FFFF',
      secondary: '#FF00FF',
      background: '#000000',
      surface: '#111111',
      text: '#00FFFF',
      textSecondary: '#FF00FF',
      accent: '#00FF00',
      success: '#00FF00',
      warning: '#FFFF00',
      error: '#FF0000',
      info: '#00FFFF',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #00FFFF, #FF00FF)',
      secondary: 'linear-gradient(135deg, #00FF00, #FFFF00)',
      background: 'linear-gradient(135deg, #000000, #111111)',
    },
    shadows: {
      small: '0 0 10px rgba(0, 255, 255, 0.3)',
      medium: '0 0 20px rgba(0, 255, 255, 0.5)',
      large: '0 0 30px rgba(0, 255, 255, 0.7)',
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px',
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
    },
    typography: {
      fontFamily: '"Courier New", monospace',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        xxl: '1.5rem',
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        bold: 700,
      },
    },
  },
  wood: {
    name: '우드',
    colors: {
      primary: '#8B4513',
      secondary: '#A0522D',
      background: '#F5DEB3',
      surface: '#DEB887',
      text: '#8B4513',
      textSecondary: '#A0522D',
      accent: '#CD853F',
      success: '#228B22',
      warning: '#DAA520',
      error: '#B22222',
      info: '#4682B4',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #8B4513, #A0522D)',
      secondary: 'linear-gradient(135deg, #CD853F, #DAA520)',
      background: 'linear-gradient(135deg, #F5DEB3, #DEB887)',
    },
    shadows: {
      small: '0 2px 4px rgba(139, 69, 19, 0.2)',
      medium: '0 4px 8px rgba(139, 69, 19, 0.3)',
      large: '0 8px 16px rgba(139, 69, 19, 0.4)',
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px',
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
    },
    typography: {
      fontFamily: '"Georgia", serif',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        xxl: '1.5rem',
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        bold: 700,
      },
    },
  },
  minimal: {
    name: '미니멀',
    colors: {
      primary: '#000000',
      secondary: '#333333',
      background: '#FFFFFF',
      surface: '#F8F8F8',
      text: '#000000',
      textSecondary: '#666666',
      accent: '#007AFF',
      success: '#34C759',
      warning: '#FF9500',
      error: '#FF3B30',
      info: '#007AFF',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #000000, #333333)',
      secondary: 'linear-gradient(135deg, #007AFF, #0051D5)',
      background: 'linear-gradient(135deg, #FFFFFF, #F8F8F8)',
    },
    shadows: {
      small: '0 1px 3px rgba(0, 0, 0, 0.1)',
      medium: '0 2px 6px rgba(0, 0, 0, 0.15)',
      large: '0 4px 12px rgba(0, 0, 0, 0.2)',
    },
    borderRadius: {
      small: '2px',
      medium: '4px',
      large: '8px',
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
    },
    typography: {
      fontFamily: '"SF Pro Display", "Helvetica Neue", sans-serif',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        xxl: '1.5rem',
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        bold: 700,
      },
    },
  },
  space: {
    name: '우주',
    colors: {
      primary: '#1E3A8A',
      secondary: '#3730A3',
      background: '#0F172A',
      surface: '#1E293B',
      text: '#F1F5F9',
      textSecondary: '#94A3B8',
      accent: '#3B82F6',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#06B6D4',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #1E3A8A, #3730A3)',
      secondary: 'linear-gradient(135deg, #3B82F6, #06B6D4)',
      background: 'linear-gradient(135deg, #0F172A, #1E293B)',
    },
    shadows: {
      small: '0 2px 4px rgba(59, 130, 246, 0.2)',
      medium: '0 4px 8px rgba(59, 130, 246, 0.3)',
      large: '0 8px 16px rgba(59, 130, 246, 0.4)',
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px',
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
    },
    typography: {
      fontFamily: '"Inter", sans-serif',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        xxl: '1.5rem',
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        bold: 700,
      },
    },
  },
  cyberpunk: {
    name: '사이버펑크',
    colors: {
      primary: '#FF0080',
      secondary: '#00FFFF',
      background: '#0A0A0A',
      surface: '#1A1A1A',
      text: '#FF0080',
      textSecondary: '#00FFFF',
      accent: '#FFFF00',
      success: '#00FF00',
      warning: '#FF8000',
      error: '#FF0000',
      info: '#0080FF',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #FF0080, #00FFFF)',
      secondary: 'linear-gradient(135deg, #FFFF00, #FF8000)',
      background: 'linear-gradient(135deg, #0A0A0A, #1A1A1A)',
    },
    shadows: {
      small: '0 0 10px rgba(255, 0, 128, 0.3)',
      medium: '0 0 20px rgba(255, 0, 128, 0.5)',
      large: '0 0 30px rgba(255, 0, 128, 0.7)',
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px',
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
    },
    typography: {
      fontFamily: '"Orbitron", "Courier New", monospace',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        xxl: '1.5rem',
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        bold: 700,
      },
    },
  },
  retro: {
    name: '레트로',
    colors: {
      primary: '#FF6B35',
      secondary: '#F7931E',
      background: '#FFF8DC',
      surface: '#FFE4B5',
      text: '#8B4513',
      textSecondary: '#A0522D',
      accent: '#FF1493',
      success: '#32CD32',
      warning: '#FFD700',
      error: '#DC143C',
      info: '#1E90FF',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #FF6B35, #F7931E)',
      secondary: 'linear-gradient(135deg, #FF1493, #FFD700)',
      background: 'linear-gradient(135deg, #FFF8DC, #FFE4B5)',
    },
    shadows: {
      small: '0 2px 4px rgba(255, 107, 53, 0.2)',
      medium: '0 4px 8px rgba(255, 107, 53, 0.3)',
      large: '0 8px 16px rgba(255, 107, 53, 0.4)',
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px',
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
    },
    typography: {
      fontFamily: '"Comic Sans MS", cursive',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        xxl: '1.5rem',
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        bold: 700,
      },
    },
  },
  nature: {
    name: '자연',
    colors: {
      primary: '#2E8B57',
      secondary: '#3CB371',
      background: '#F0FFF0',
      surface: '#E6FFE6',
      text: '#2E8B57',
      textSecondary: '#3CB371',
      accent: '#FF6347',
      success: '#228B22',
      warning: '#DAA520',
      error: '#B22222',
      info: '#4682B4',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #2E8B57, #3CB371)',
      secondary: 'linear-gradient(135deg, #228B22, #32CD32)',
      background: 'linear-gradient(135deg, #F0FFF0, #E6FFE6)',
    },
    shadows: {
      small: '0 2px 4px rgba(46, 139, 87, 0.2)',
      medium: '0 4px 8px rgba(46, 139, 87, 0.3)',
      large: '0 8px 16px rgba(46, 139, 87, 0.4)',
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px',
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
    },
    typography: {
      fontFamily: '"Georgia", serif',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        xxl: '1.5rem',
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        bold: 700,
      },
    },
  },
};

interface ThemeContextType {
  currentTheme: Theme;
  setTheme: (themeName: string) => void;
  availableThemes: Theme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

const GlobalStyle = createGlobalStyle<{ theme: Theme }>`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${props => props.theme.typography.fontFamily};
    background: ${props => props.theme.gradients.background};
    color: ${props => props.theme.colors.text};
    transition: all 0.3s ease;
  }

  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${props => props.theme.colors.surface};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.accent};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${props => props.theme.colors.primary};
  }
`;

export const ThemeProviderComponent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentThemeName, setCurrentThemeName] = useState<string>('dark');
  
  const currentTheme = themes[currentThemeName];
  const availableThemes = Object.values(themes);

  const setTheme = (themeName: string) => {
    setCurrentThemeName(themeName);
    localStorage.setItem('selectedTheme', themeName);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme && themes[savedTheme]) {
      setCurrentThemeName(savedTheme);
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, availableThemes }}>
      <ThemeProvider theme={currentTheme}>
        <GlobalStyle theme={currentTheme} />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

// Theme Selector Component
export const ThemeSelector: React.FC = () => {
  const { currentTheme, setTheme, availableThemes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '8px',
          padding: '0.5rem 1rem',
          color: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}
      >
        🎨 {currentTheme.name}
        <span style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            background: 'rgba(0, 0, 0, 0.9)',
            backdropFilter: 'blur(10px)',
            borderRadius: '8px',
            padding: '0.5rem',
            minWidth: '200px',
            zIndex: 1000,
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          {availableThemes.map((theme) => (
            <button
              key={theme.name}
              onClick={() => {
                setTheme(theme.name.toLowerCase());
                setIsOpen(false);
              }}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                color: 'white',
                padding: '0.75rem',
                cursor: 'pointer',
                borderRadius: '4px',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'background 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'none';
              }}
            >
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  background: theme.gradients.primary,
                  border: '2px solid white'
                }}
              />
              {theme.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
