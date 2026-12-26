import { Loading } from "solid-js";
import { Layout } from "~/components/layout";
import { Router } from "./router";
import "@fontsource/lato/400.css";
import "@fontsource/lato/400-italic.css";
import "@fontsource/lato/700.css";
import "@fontsource/lato/900.css";
import "./app.css";

export default function App() {
  return (
    <Router>
      {(props) => (
        <Layout>
          <Loading>{props.children}</Loading>
        </Layout>
      )}
    </Router>
  );
}
