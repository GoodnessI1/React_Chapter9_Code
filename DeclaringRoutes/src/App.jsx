import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import UsersHeader from "./users/UsersHeader";
import UsersMain from "./users/UsersMain";
import GroupsHeader from "./users/GroupsHeader";
import GroupsMain from "./users/GroupsMain";

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import MyComponent from "./MyComponent";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/users" element={<UsersHeader />} />
        <Route path="/groups" element={<GroupsHeader />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

