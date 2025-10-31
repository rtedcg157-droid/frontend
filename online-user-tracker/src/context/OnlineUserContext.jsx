import React, {
  createContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import fetchOnlineUsers from "../mockApi";

export const OnlineUserContext = createContext();

const OnlineUserProvider = ({ children }) => {
  const [onlineUsers, setOnlineUsers] = useState(0);

  const updateUsers = useCallback(async () => {
    const users = await fetchOnlineUsers();
    setOnlineUsers(users);
  }, []);

  useEffect(() => {
    updateUsers();
    const interval = setInterval(updateUsers, 5000);

    return () => clearInterval(interval);
  }, [updateUsers]);

  const value = useMemo(
    () => ({ onlineUsers, updateUsers }),
    [onlineUsers, updateUsers]
  );

  return (
    <OnlineUserContext.Provider value={value}>
      {children}
    </OnlineUserContext.Provider>
  );
};

export default OnlineUserProvider;
