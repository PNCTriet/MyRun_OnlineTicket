// import { redirect } from 'next/navigation';
import { isSiteLaunched } from '../config/launch';
import HomeClient from "./HomeClient";

export default function Page() {
  // Check if site is launched on server-side
  if (!isSiteLaunched()) {
    //redirect('/launch');
  }

  return <HomeClient />;
}