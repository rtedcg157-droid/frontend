import React, { useRef, useEffect, useState } from "react";
import useOnlineUsers from "../customHook/useOnlineUsers";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const OnlineUserTracker = () => {
  const { onlineUsers } = useOnlineUsers();
  const previousUsers = useRef(onlineUsers);
  const [trend, setTrend] = useState(null);
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    if (previousUsers.current !== onlineUsers) {
      if (onlineUsers > previousUsers.current) setTrend("up");
      else if (onlineUsers < previousUsers.current) setTrend("down");
      previousUsers.current = onlineUsers;
      setLastUpdated(new Date().toLocaleTimeString());
    }
  }, [onlineUsers]);

  return (
    <div className="users">
      <h2>Online Users Tracker</h2>
      <div>
        <span>{onlineUsers}</span>
        {trend === "up" && (
          <FaArrowUp style={{ color: "green", marginLeft: "6px" }} />
        )}
        {trend === "down" && (
          <FaArrowDown style={{ color: "red", marginLeft: "6px" }} />
        )}
      </div>
      <p>Last updated: {lastUpdated || "Fetching..."}</p>
    </div>
  );
};

export default OnlineUserTracker;
