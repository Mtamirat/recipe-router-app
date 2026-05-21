import { Links, Meta, Outlet, Scripts } from "react-router";
import { Link } from "react-router";
import "./styles.css";

export default function Root() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>

      <body>
        <nav className="navbar">
          <h1>Recipe Gallery</h1>

          <div>
            <Link to="/">Home</Link>
            <Link to="/gallery">Gallery</Link>
          </div>
        </nav>

        <main>
          <Outlet />
        </main>

        <Scripts />
      </body>
    </html>
  );
}