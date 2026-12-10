import { useEffect, useState } from "react";
import students from "../data/student";

const STORAGE_KEY = "lab3-favorite-students";

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return [...new Set(saved.filter((id) => students.some((student) => student.id === id)))];
  } catch {
    return [];
  }
}

export default function useFavorites() {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Vẫn dùng được favorites trong phiên hiện tại nếu trình duyệt chặn lưu trữ.
    }
  }, [favorites]);

  function toggleFavorite(studentId) {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(studentId)
        ? currentFavorites.filter((id) => id !== studentId)
        : [...currentFavorites, studentId],
    );
  }

  return { favorites, toggleFavorite };
}
