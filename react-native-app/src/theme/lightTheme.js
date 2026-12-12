import { MD3LightTheme } from "react-native-paper";

const LightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,

    background: "#F0F0F0", 
    onBackground: "#0B0E11", 

    surface: "#FFFFFF", 
    onSurface: "#959595", 

    primary: "#1A4BFF", 
    onPrimary: "#FFFFFF", 
    inverseOnPrimary: "#000000", 

    primaryContainer: "#D9E2FF", 
    onPrimaryContainer: "#002261", 

  
    secondary: "#8AA5FF", 
    onSecondary: "#FFFFFF", 

    surfaceVariant: "#1A1E23", 
    onSurfaceVariant: "#A5AAB2", 

    secondaryContainer: "#E6E9EF", 
    onSecondaryContainer: "#1A1E23", 

    tertiary: "#00BFD6", 
    onTertiary: "#FFFFFF", 

    outline: "#F2F2F2", 
    border: "#E4E4E4", 
    outlineVariant: "#ECEEF2", 

    inverseSurface: "#1A1E23", 
    inverseOnSurface: "#F4F6F9", 

    shadow: "#FFFFFF", 
    scrim: "#F6F6F6", 

      error: "#FFB4AB", 
    onError: "#690005", 

    warning: "#FFD580", 
    onWarning: "#663C00", 

    info: "#8FD3FF", 
    onInfo: "#00344A", 

    success: "#27BC79", 
    onSuccess: "#03382C", 
  },
  roundness: 30,
  
};

export default LightTheme;