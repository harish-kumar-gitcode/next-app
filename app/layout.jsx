//This is the style import.
import "@/assets/styles/global.css";

const HomeLayout = ({ children }) => {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
};

export default HomeLayout;
