import { render } from "@solidjs/web";
import { Loading } from "solid-js";
import "./app.css";
import { Layout } from "./layout";
import { Router } from "./router";

render(
  () => (
    <Router>
      {(props) => (
        <Layout>
          <Loading>{props.children}</Loading>
        </Layout>
      )}
    </Router>
  ),
  document.getElementById("root")!,
);
