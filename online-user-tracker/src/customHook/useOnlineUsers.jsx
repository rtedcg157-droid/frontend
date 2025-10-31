import React, { useContext } from "react";
import { OnlineUserContext } from "../context/OnlineUserContext";

const useOnlineUsers = () => {
  const context = useContext(OnlineUserContext);
  if (!context) {
    throw new Error("useOnlineUsers must be used inside onlineUserProvider");
  }
  return context;
};

export default useOnlineUsers;
