"use client";

export default function Error({ reset }) {
  return (
    <div className="container py-5 text-center">
      <h1>Something went wrong</h1>
      <p>Please try again.</p>
      <button type="button" className="btn btn-primary" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
