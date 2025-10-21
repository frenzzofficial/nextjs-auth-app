import Link from "next/link";

const AuthAdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center py-2">
      <Link
        href="/"
        className="text-primary hover:underline transition underline-offset-4 decoration-solid"
      >
        Return to Homepage
      </Link>
      {/* Your content here */}
      {children}
    </section>
  );
};

export default AuthAdminLayout;
