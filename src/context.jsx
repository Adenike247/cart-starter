import { useContext, useReducer, createContext, useEffect } from 'react';
import reducer from './reducer';
import { getTotals } from './utils';

const AppContext = createContext();
const url ='https://www.course-api.com/react-useReducer-cart-project'
const initialState = {
  loading: true,
  cart: new Map(),
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { totalAmount, totalCost } = getTotals(state.cart);
  // Action functions
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const removeItem = (id) => {
    dispatch({ type: 'REMOVE', payload: id });
  };

  const increaseAmount = (id) => {
    dispatch({ type: 'INCREASE', payload: id });
  };

  const decreaseAmount = (id) => {
    dispatch({ type: 'DECREASE', payload: id });
  };
const fetchData = async () =>{
dispatch({type:'LOADING'});
const response =await fetch(url);
const cart =await response.json();
dispatch({type:'DISPLAY_ITEMS', payload:{cart}})
}
useEffect(()=>{
  fetchData()
},[])
  return (
    <AppContext.Provider
      value={{
        ...state,
        clearCart,
        removeItem,
        increaseAmount,
        decreaseAmount,
        totalAmount,
        totalCost
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useGlobalContext = () => {
  return useContext(AppContext);
};
