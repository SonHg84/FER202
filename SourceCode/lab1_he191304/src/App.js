import { useState } from "react";
import StudentProfile from "./components/StudentProfile";
import FriendList from "./components/FriendList";
import student from "./data/student";
import initialFriends from "./data/friends";
import "./App.css";

function App() {
  const [isOnline, setIsOnline] = useState(student.isOnline);
  const [friends, setFriends] = useState(initialFriends);

  const toggleFollow = (friendId) => {
    setFriends((currentFriends) =>
      currentFriends.map((friend) =>
        friend.id === friendId
          ? { ...friend, isFollowing: !friend.isFollowing }
          : friend,
      ),
    );
  };

  return (
    <main className="app">
      <div className="hehe">
        <StudentProfile
          student={student}
          isOnline={isOnline}
          onToggleStatus={() => setIsOnline((currentStatus) => !currentStatus)}
        />
        <FriendList friends={friends} onToggleFollow={toggleFollow} />
      </div>
      <div className="hehe">
        <StudentProfile
          student={student}
          isOnline={isOnline}
          onToggleStatus={() => setIsOnline((currentStatus) => !currentStatus)}
        />
        <FriendList friends={friends} onToggleFollow={toggleFollow} />
      </div>
    </main>
  );
}

export default App;
