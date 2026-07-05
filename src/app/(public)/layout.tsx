import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <main className="public-main" style={{
        flex: 1,
        maxWidth: "74rem",
        width: "100%",
        margin: "0 auto",
        padding: "4rem 2rem",
      }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
