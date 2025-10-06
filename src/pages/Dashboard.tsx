import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Dashboard(){
  const [me, setMe] = useState<any>(null);
  useEffect(()=>{
    fetch('/api/auth/me', { credentials: 'include' })
      .then(r => r.ok ? r.json() : null)
      .then(setMe);
  },[]);
  return (
    <>
      <Navbar />
      <div style={{padding: 24}}>
        <h1>Dashboard</h1>
        {me ? <pre>{JSON.stringify(me,null,2)}</pre> : "Loading..."}
      </div>
    </>
  );
}
