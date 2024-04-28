import Login from "@/components/auth/Login";
import dynamic from "next/dynamic";


export default function Home() {

  const MyComponentWithRouter = dynamic(
      () => import('../../components/auth/Login'),
      { ssr: false }
  );

  return (
      <MyComponentWithRouter/>
  )
}
