import React, { useEffect, useState } from 'react';

export default function StoryList() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    // TODO: query AppSync for stories
  }, []);

  return (
    <div>
      <button>Create new story</button>
      <ul>
        {stories.map(s => (
          <li key={s.id}>{s.title}</li>
        ))}
      </ul>
    </div>
  );
}