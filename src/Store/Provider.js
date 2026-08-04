import { useReducer } from "react";
import { initState } from "./Reducer";
import Reducer from "./Reducer";
import Context from "./Context";
import logger from "./logger";
function Provider({ children }) {
  const [state, dispatch] = useReducer(logger(Reducer), initState);
  return (
    <Context.Provider value={[state, dispatch]}>{children}</Context.Provider>
  );
}
export default Provider;
