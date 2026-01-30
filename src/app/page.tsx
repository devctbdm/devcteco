import Container from "@/components/comom/Container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Home - Development Team",
    template: "%s | Devcteco - Development Team",
  },
  description: "Devcteco - Development Team",
  keywords: ["Devcteco", "Development", "Team"],
  authors: [{ name: "Devcteco" }],
  creator: "Devcteco",
  publisher: "Devcteco",
};

const HomePage = () => {
  return (
    <div>
      <Container>
        <h1>Welcome to Devcteco - Development Team</h1>
        <div>this is test </div>
        <div>hello world</div>
      </Container>
    </div>
  );
};

export default HomePage;
