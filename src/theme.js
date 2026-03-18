import { createTheme } from '@mui/material/styles';

const getTheme = (mode) => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#4d5dc9' : '#667eea',
        light: isDark ? '#667eea' : '#8b9eff',
        dark: isDark ? '#3a4aa8' : '#5568d3',
      },
      secondary: {
        main: isDark ? '#5d3a7a' : '#764ba2',
        light: isDark ? '#764ba2' : '#9b6ec9',
        dark: isDark ? '#4a2e61' : '#5d3a7a',
      },
      error: {
        main: '#f56565',
        light: '#fc8181',
        dark: '#e53e3e',
      },
      background: {
        default: isDark ? '#121212' : '#f5f5f5',
        paper: isDark ? '#1e1e1e' : '#ffffff',
      },
    },
    typography: {
      fontFamily: '"Product Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif',
      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            padding: '12px 24px',
            fontSize: '1rem',
            fontWeight: 600,
            boxShadow: 'none',
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: isDark
                ? '0 5px 15px rgba(77, 93, 201, 0.3)'
                : '0 5px 15px rgba(102, 126, 234, 0.4)',
              transform: 'translateY(-2px)',
            },
          },
          contained: {
            background: isDark
              ? 'linear-gradient(135deg, #4d5dc9 0%, #5d3a7a 100%)'
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: isDark
                ? 'linear-gradient(135deg, #3a4aa8 0%, #4a2e61 100%)'
                : 'linear-gradient(135deg, #5568d3 0%, #5d3a7a 100%)',
            },
            '&.Mui-disabled': {
              background: isDark
                ? 'linear-gradient(135deg, #4d5dc9 0%, #5d3a7a 100%)'
                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              opacity: 0.5,
            },
          },
          outlined: {
            borderWidth: 2,
            '&:hover': {
              borderWidth: 2,
            },
          },
        },
        variants: [
          {
            props: { color: 'error', variant: 'contained' },
            style: {
              background: 'linear-gradient(135deg, #f56565 0%, #e53e3e 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #e53e3e 0%, #c53030 100%)',
                boxShadow: '0 5px 15px rgba(245, 101, 101, 0.4)',
              },
            },
          },
          {
            props: { color: 'secondary', variant: 'contained' },
            style: {
              background: 'linear-gradient(135deg, #718096 0%, #4a5568 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #4a5568 0%, #2d3748 100%)',
                boxShadow: '0 5px 15px rgba(113, 128, 150, 0.4)',
              },
            },
          },
          {
            props: { color: 'success', variant: 'contained' },
            style: {
              background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #38a169 0%, #2f8a5d 100%)',
                boxShadow: '0 5px 15px rgba(72, 187, 120, 0.4)',
              },
            },
          },
        ],
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease',
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 10,
              '&.Mui-focused fieldset': {
                borderColor: isDark ? '#4d5dc9' : '#667eea',
                borderWidth: 2,
              },
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            transition: 'all 0.3s ease',
          },
        },
      },
    },
  });
};

export default getTheme;
