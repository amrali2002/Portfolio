import { Route, Switch } from "wouter";
import Header from "./components/Header";
import SocialIcons from "./components/SocialIcons";
import Home from "./pages/Home";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import "./index.css";

function NotFound() {
  return (
    <div style={{ paddingTop: "100px", textAlign: "center" }}>
      <h1>404 - Page Not Found</h1>
    </div>
  );
}

function App() {
  return (
    <>
      <Header />
      <div className="s_c">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/portfolio" component={Portfolio} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
        <SocialIcons />
      </div>
    </>
  );
}

export default App;
