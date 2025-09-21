// store/authReducer.ts
const initialState = {
  registeredUser: {
    email: "",
    password: ""
  }
};

export default function authReducer(state = initialState, action: any) {
  switch (action.type) {
    case "REGISTER":
      return {
        ...state,
        registeredUser: {
          email: action.payload.email,
          password: action.payload.password
        }
      };
    default:
      return state;
  }
}
