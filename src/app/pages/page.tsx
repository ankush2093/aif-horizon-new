import Link from 'next/link';

const HomePage = () => {
  return (
    <div>
      <h1>Welcome to StackSkool Internships</h1>
      <div>
        <Link href="/internships/fullStack">
          <p>Full Stack Web Development</p>
        </Link>
      </div>
      <div>
        <Link href="/internships/dataAnalytics">
          <p>Data Analytics</p>
        </Link>
      </div>
      {/* Add more internship links... */}
    </div>
  );
};

export default HomePage;
