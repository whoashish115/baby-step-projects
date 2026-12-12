import { MD3DarkTheme } from "react-native-paper";

const DarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,

    background: "#000000", 
    onBackground: "#ffffff", 
    surface: "#181D23", 
    onSurface: "#9E9EAB", 
    primary: "#3E58FF", 
    onPrimary: "#FFFFFF", 

    primaryContainer: "#0D2A47", 
    onPrimaryContainer: "#CDE8FF", 

    secondary: "#8AA5FF", 
    onSecondary: "#FFFFFF", 

    surfaceVariant: "#1A1E23", 
    onSurfaceVariant: "#A5AAB2", 

    secondaryContainer: "#252C33", 
    onSecondaryContainer: "#D0D5DA", 

    tertiary: "#3DD6E8", 
    onTertiary: "#000000", 

    outline: "#2D2D2D", 
    border: "#454545", 
    outlineVariant: "#006EFF", 

    inverseSurface: "#000000", 
    inverseOnSurface: "#0A0A0A", 

    shadow: "#000000", 
    scrim: "#000000", 

    error: "#EA5949", 
    onError: "#690005", 

    warning: "#E2A62E", 
    onWarning: "#663C00", 

    info: "#1D94E3", 
    onInfo: "#00344A", 

    success: "#2DA972", 
    onSuccess: "#03382C", 
  },
  roundness: 30,
  
};

export default DarkTheme;