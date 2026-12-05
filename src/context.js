import { createContext, useLayoutEffect, useReducer } from 'react';

export const ThemeContext = createContext();

const storageKey = 'portfolio-theme';

function initialTheme() {
  try {
    return { outrun: window.localStorage.getItem(storageKey) !== 'vapourwave' };
  } catch {
    return { outrun: true };
  }
}

function themeReducer(state, action) {
  return action.type === 'TOGGLE' ? { outrun: !state.outrun } : state;
}

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, undefined, initialTheme);
  useLayoutEffect(() => {
    try {
      window.localStorage.setItem(storageKey, state.outrun ? 'outrun' : 'vapourwave');
    } catch {
      // Theme switching also works with browser storage disabled.
    }
  }, [state.outrun]);

  return <ThemeContext.Provider value={{ state, dispatch }}>{children}</ThemeContext.Provider>;
}
