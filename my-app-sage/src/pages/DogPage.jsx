import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchDog } from "../features/dog/dogSlice.js";
import Loading from "../components/Loading.jsx";
import DogImage from "../components/DogImage.jsx";

export default function DogPage() {
  const dispatch = useDispatch();
  const { imageUrl, loading, error } = useSelector((state) => state.dog);

  useEffect(() => {
    dispatch(fetchDog());
  }, [dispatch]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🐶 Random Dog</h2>

      {loading && <Loading />}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {imageUrl && <DogImage imageUrl={imageUrl} />}

      <button onClick={() => dispatch(fetchDog())} style={{ marginTop: "10px" }}>
        Get Another Dog
      </button>
    </div>
  );
}
