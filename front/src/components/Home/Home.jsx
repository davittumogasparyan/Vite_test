import React, { useState, useEffect } from "react";
import axios from "axios";

const Home = () => {
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    axios
      .get("/api/device_inner/list/") // Proxied to https://climatenet.am/device_inner/list/
      .then((response) => setDevices(response.data))
      .catch((error) => console.error("Error fetching devices:", error));
  }, []);

  return (
    <>
      <h1>Device List</h1>

      <ol>
        {devices.map((device) => (
          <li key={device.id}>
            <strong>{device.name}</strong> — Status:{" "}
            <span
              style={{
                color: device.Status === "online" ? "green" : "red",
              }}
            >
              {device.Status}
            </span>{" "}
            <br />
            Location: {device.parent_name} ({device.latitude},{" "}
            {device.longitude})
            <br />
            Last Updated: {new Date(device.last_updated).toLocaleString()}
          </li>
        ))}
      </ol>
    </>
  );
};

export default Home;
