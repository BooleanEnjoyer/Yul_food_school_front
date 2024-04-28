import { useRouter } from 'next/router';

const NewPassword = () => {
  const router = useRouter();
  const { token } = router.query;


  return (
    <div>
      {/* Render your component */}
      <p>Token: {token}</p>
    </div>
  );
};

export default NewPassword;