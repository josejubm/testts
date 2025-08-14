import AppRoutes from "./routes/AppRoutes";
import "@patternfly/react-core/dist/styles/base.css";
import "./index.css";

import AmazonLikeHomepage from "./pages/books/home-page";
import BookstoreHomepage from "./pages/books/home-books";

function App() {
  //return <AmazonLikeHomepage />;
  return <BookstoreHomepage />; 
}
export default App;
