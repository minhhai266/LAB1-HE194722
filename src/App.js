import "./App.css";
import StudentProfile from "./components/StudentProfile.jsx";
import FriendList from "./components/FriendList.jsx";
import student from "./datas/student.js";
import friend from "./datas/friends.js";
import { useState } from "react";

function App() {
  return (
    <>
      <StudentProfile student={student} />
      <FriendList initialFriends={friend} />
    </>
  );
}
export default App;
