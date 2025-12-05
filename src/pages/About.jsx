import { useEffect, useState } from "react";
import axios from "axios";

export default function AsyncAxiosExample() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const loadPhotos = async () => {
      try {
        const res = await axios.get("https://picsum.photos/v2/list?limit=5");
        setPhotos(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    loadPhotos();
  }, []);

  return (
    <>
      <h2>Photos</h2>
      {photos.map(p => (
        <img key={p.id} src={p.download_url} width="150" />
      ))}
    </>
  );
}
