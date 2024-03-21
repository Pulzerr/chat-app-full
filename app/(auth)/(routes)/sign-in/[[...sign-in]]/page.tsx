import { SignIn } from "@clerk/nextjs"; //imports <Signin /> component from @clerk/nextjs, and renders it
 
//This page creates a sign-in page and renders it in.
//Authentication

export default function Page() {
  return <SignIn />;
}