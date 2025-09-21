const initialState = {
  darkMode: false   
};

export default function themeReducer(state = initialState, action: any) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return { ...state, darkMode: !state.darkMode };
    default:
      return state;
  }
}
