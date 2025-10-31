import React from "react";

function fetchOnlineUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const users = Math.floor(Math.random() * 100);
      resolve(users);
    }, 5000);
  });
}

export default fetchOnlineUsers;
