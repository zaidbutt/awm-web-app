import React, { useState } from 'react';
import { Storage } from 'aws-amplify';
import { v4 as uuidv4 } from 'uuid';

export default function MediaUploader({ userId, onUploaded }) {
  const [file, setFile] = useState(null);

  async function upload() {
    if (!file) return;
    const key = `users/${userId}/media/${uuidv4()}_${file.name}`;
    try {
      await Storage.put(key, file, { level: 'protected', contentType: file.type });
      onUploaded && onUploaded(key);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <input type='file' onChange={e => setFile(e.target.files[0])} />
      <button onClick={upload}>Upload</button>
    </div>
  );
}