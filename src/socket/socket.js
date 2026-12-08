
import { io } from "socket.io-client";

const socket = io("https://campus-connect-backend-t15z.onrender.com", {
    autoConnect: true,
    reconnection: true
});

export default socket;
