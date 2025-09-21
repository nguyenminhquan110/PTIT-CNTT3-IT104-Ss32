// store/companyReducer.ts
const initialState = {
  company: "Rikkei Academy"
};

export default function companyReducer(state = initialState, action: any) {
  switch (action.type) {
    case "CHANGE_COMPANY":
      return { ...state, company: "RikkeiSoft" };
    default:
      return state;
  }
}
