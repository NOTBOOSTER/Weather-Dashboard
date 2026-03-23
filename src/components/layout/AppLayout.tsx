import Navbar from "./Navbar";

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-base min-h-screen">
      <Navbar />
      <main className="px-5 md:px-10 py-8 max-w-7xl mx-auto">{children}</main>
    </div>
  );
};

export default AppLayout;
