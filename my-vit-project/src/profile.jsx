import { useSearchParams } from "react-router-dom";

export default function Profile() {
  const [searchParams] = useSearchParams();

  const name = searchParams.get("name");
  const role = searchParams.get("role");

  return (
    <>
      <h2>👤 Profile Page</h2>
      <p>Name: {name}</p>
      <p>Role: {role}</p>
    </>
  );
}
